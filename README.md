# Moc BI

A lightweight React + TypeScript starter for building a website.

## Features

- React + TypeScript scaffolded with Vite
- Minimal CSS and asset structure for fast prototyping

## Tech stack

- React
- TypeScript
- Vite
- SWC (fast compilation via template)

## Development

Prerequisites:

- Node 24 and npm

Install:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build the production site:

```bash
npm run build
```

Preview the production build:

```bash
npx vite preview
```

## Deployment

`.github/workflows/deploy-pages.yml` builds the site and deploys `dist/` to GitHub Pages. Pull requests to `main` only build; pushes to `main` and manual runs on `main` also deploy. No FTP secrets are needed.

In the repository's **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. The default project URL is `https://joamik.github.io/moc-bi/`.

For `moc-bi.pl`, configure and verify the custom domain in GitHub Pages and update its DNS before switching traffic. See [GitHub's custom domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site). The existing `robots.txt` and sitemap reference `https://moc-bi.pl/`; update them if using a different permanent domain.

