import { Injectable } from '@angular/core';

export interface GithubApkRelease {
  repoName: string;
  repoUrl: string;
  releaseName: string;
  tagName: string;
  releaseUrl: string;
  publishedAt: string;
  fileName: string;
  downloadUrl: string;
  sizeBytes: number;
  sizeFormatted: string;
  downloadCount: number;
}

interface CachedReleases {
  timestamp: number;
  items: GithubApkRelease[];
}

@Injectable({ providedIn: 'root' })
export class GithubReleasesService {
  readonly username = 'hamynaeem';
  private readonly cacheKey = 'vibecoder-github-apk-releases';
  private readonly cacheTtlMs = 10 * 60 * 1000; // 10 minutes

  async getApkReleases(forceRefresh = false): Promise<{
    items: GithubApkRelease[];
    rateLimited: boolean;
    error: boolean;
  }> {
    if (!forceRefresh) {
      const cached = this.readCache();
      if (cached) {
        return { items: cached, rateLimited: false, error: false };
      }
    }

    try {
      const reposRes = await fetch(
        `https://api.github.com/users/${this.username}/repos?per_page=100&sort=pushed`,
        { headers: { Accept: 'application/vnd.github+json' } }
      );

      if (reposRes.status === 403 || reposRes.status === 429) {
        return { items: this.readCache() || [], rateLimited: true, error: false };
      }

      if (!reposRes.ok) {
        return { items: [], rateLimited: false, error: true };
      }

      const repos = (await reposRes.json()) as Array<{
        name: string;
        html_url: string;
        language: string | null;
        fork: boolean;
        private: boolean;
      }>;

      // Check public non-fork repos — prioritize Dart/Flutter and mobile/app repos first
      const candidateRepos = repos.filter((r) => !r.private && !r.fork).slice(0, 30);

      let rateLimited = false;
      const results = await Promise.all(
        candidateRepos.map(async (repo): Promise<GithubApkRelease[]> => {
          try {
            const relRes = await fetch(
              `https://api.github.com/repos/${this.username}/${repo.name}/releases?per_page=3`,
              { headers: { Accept: 'application/vnd.github+json' } }
            );

            if (relRes.status === 403 || relRes.status === 429) {
              rateLimited = true;
              return [];
            }

            if (!relRes.ok) {
              return [];
            }

            const releases = (await relRes.json()) as Array<{
              name: string;
              tag_name: string;
              html_url: string;
              published_at: string;
              draft: boolean;
              assets: Array<{
                name: string;
                browser_download_url: string;
                size: number;
                download_count: number;
              }>;
            }>;

            const apkItems: GithubApkRelease[] = [];
            for (const release of releases) {
              if (release.draft) continue;
              for (const asset of release.assets || []) {
                if (asset.name.toLowerCase().endsWith('.apk')) {
                  apkItems.push({
                    repoName: repo.name,
                    repoUrl: repo.html_url,
                    releaseName: release.name || release.tag_name,
                    tagName: release.tag_name,
                    releaseUrl: release.html_url,
                    publishedAt: release.published_at,
                    fileName: asset.name,
                    downloadUrl: asset.browser_download_url,
                    sizeBytes: asset.size || 0,
                    sizeFormatted: this.formatBytes(asset.size || 0),
                    downloadCount: asset.download_count || 0,
                  });
                }
              }
            }
            return apkItems;
          } catch {
            return [];
          }
        })
      );

      const flattened = results
        .flat()
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

      if (!rateLimited) {
        this.writeCache(flattened);
      }

      return { items: flattened, rateLimited, error: false };
    } catch {
      return { items: [], rateLimited: false, error: true };
    }
  }

  private formatBytes(bytes: number): string {
    if (!bytes || bytes <= 0) return '—';
    const units = ['B', 'KB', 'MB', 'GB'];
    const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    const value = bytes / Math.pow(1024, i);
    return `${value.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
  }

  private readCache(): GithubApkRelease[] | null {
    try {
      const raw = sessionStorage.getItem(this.cacheKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as CachedReleases;
      if (Date.now() - parsed.timestamp > this.cacheTtlMs) {
        sessionStorage.removeItem(this.cacheKey);
        return null;
      }
      return Array.isArray(parsed.items) ? parsed.items : null;
    } catch {
      return null;
    }
  }

  private writeCache(items: GithubApkRelease[]): void {
    try {
      const payload: CachedReleases = { timestamp: Date.now(), items };
      sessionStorage.setItem(this.cacheKey, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }
}
