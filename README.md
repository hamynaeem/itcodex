# Vibecoder — Personal Developer Portfolio

Personal developer portfolio of **Muhammad Hamza Naeem** (`Full Stack Developer | Flutter Developer | Angular Developer | Firebase Developer`), built with **Angular 21**, **TypeScript**, **Bootstrap 5**, and **Firebase**.

## Features

- **Pages**: Home, About, Skills, Projects (filterable + detail modal), Services, Resume (print/PDF-ready), Contact (Firestore + WhatsApp), Flutter Dev, Angular Dev.
- **Themes**: Responsive dark and light glassmorphism themes with `localStorage` persistence.
- **Firebase Backend**: Authentication, Cloud Firestore (`projects`, `contactMessages`, `portfolioInfo`, `admins`), Analytics, and hardened `firestore.rules`.
- **Protected Admin Dashboard (`/admin`)**: Role-protected via Firebase custom claim `admin: true` or server-managed `admins/{uid}` document. Manage projects (add, edit, delete), view/manage contact messages, edit portfolio info, and inspect Firebase status.
- **SEO & Accessibility**: Dynamic titles and meta tags, Open Graph metadata, `robots.txt`, `sitemap.xml`, skip link, keyboard focus rings, and reduced-motion support.

## Development

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Production Build

```bash
npm run build
```

## Deployment

### Firebase Hosting & Firestore Rules
```bash
firebase login
npm run build:prod
firebase deploy --only hosting,firestore:rules
```

### Netlify
Configured via `netlify.toml` (`public/_redirects` handles SPA routing).
