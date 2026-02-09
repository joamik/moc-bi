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

- Node 18+ and npm

Install:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build production server:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```


## Deployment

This repository includes a GitHub Actions workflow that builds the app and deploys the generated `dist/` folder to an external FTP server: see `.github/workflows/deploy-ftp.yml`.

Required repository secrets (set in Settings → Secrets → Actions):

- `FTP_SERVER` — hostname or IP of the FTP server
- `FTP_USERNAME` — FTP account username
- `FTP_PASSWORD` — FTP account password
- `FTP_REMOTE_PATH` — remote path to upload the site (e.g. `/public_html`)
- `FTP_PORT` — (optional) custom FTP port; defaults to 21 if unset

How the workflow runs:

- It triggers on pushes to the `main` branch by default. Update the workflow if you want other branches or tags.
- The job installs dependencies, runs `npm run build`, then uploads the `dist/` directory to the configured FTP path.

