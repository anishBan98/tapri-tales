# Tapri Tales — Vercel Deployment

## Hosting model

Tapri Tales is a browser game built with Vite, React, TypeScript and Phaser. Vercel builds the application into static assets (`dist/`) and serves those assets globally. Players do not install or download anything.

## GitHub repository

Recommended repository name: `tapri-tales`

Recommended visibility while the game is in development: **Private**. The deployed game can still be publicly accessible. Repository visibility and website visibility are separate settings.

Keep the repository root at the project root (the directory containing `package.json` and `vercel.json`). Do not upload `node_modules/`, `dist/`, `.env` files, API keys, or credentials.

## Vercel project settings

Vercel should detect the Vite framework. The included `vercel.json` explicitly sets:

- Framework preset: Vite
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`

No environment variables are required for the current local-only save implementation. Do not add OpenAI or database secrets until the corresponding server-side integrations have been implemented.

## Connect and deploy

1. Push the project to the `main` branch of the GitHub repository.
2. In Vercel, choose **Add New → Project** and import `tapri-tales` from GitHub.
3. Confirm the project root is the repository root and the settings above are selected.
4. Deploy. Vercel will provide a public `*.vercel.app` URL.
5. Test the public URL on desktop and mobile, including a complete campaign save/resume cycle.

## Continuous deployment

After Git integration is enabled, pushes to the configured production branch trigger production deployments. Pull requests and non-production branches can generate preview deployments.

## Release gate

Do not describe the deployment as production-ready until the Vercel build succeeds and the deployed game has passed browser smoke tests on desktop and mobile. The current build is a development foundation; the remaining systems and final art are tracked in `docs/BUILD_STATUS.md` and `docs/PRODUCTION_ROADMAP.md`.
