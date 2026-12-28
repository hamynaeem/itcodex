# APK Assets

Place your release `.apk` files in this folder (for example, `medibook.apk` or `track_pro.apk`).

Angular automatically copies everything under `src/assets/` into the build output, so each APK becomes downloadable at:

```
assets/apk/<filename>.apk
```

Then open **`/admin` → Projects → Edit** and set **APK Download URL / Path** to `assets/apk/<filename>.apk` (or a GitHub Releases `.apk` URL).

The **Download APK** button appears automatically on project cards and in the project details modal whenever `apkUrl` is set.
