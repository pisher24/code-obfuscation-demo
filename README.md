
# Obfuscation Demo (Simple JS app)

This repository contains a tiny single-page JavaScript app and a GitHub Actions workflow that:
1. Builds the static site
2. Obfuscates the frontend JS using `javascript-obfuscator`
3. Uploads the obfuscation source map as a protected artifact
4. Deploys the obfuscated static site to GitHub Pages (gh-pages branch)

## Usage
- Local (quick test):
  1. Install dependencies: `npm ci`
  2. Build + obfuscate: `npm run build`
  3. Serve the `dist/` folder (e.g., `npx http-server dist`)

- On GitHub:
  1. Push this repo to GitHub.
  2. The workflow `.github/workflows/ci.yml` runs on push to `main`, builds, obfuscates, uploads mapping, and deploys to GitHub Pages.

## Notes
- Mapping/source map file is uploaded as a GitHub Actions artifact. Keep it private and restrict access.
- Obfuscation is deterministic (`--seed 12345`) to help with reproducibility.
- This demo uses `javascript-obfuscator` (open source). For stronger protection in production, evaluate commercial tools.


## Docker image publishing (CI)

This repository's GitHub Actions workflow now builds the static site, obfuscates the JS, and publishes a Docker image to GitHub Container Registry (GHCR) under `ghcr.io/<owner>/obfuscation-demo:<sha>`.

To also push to Docker Hub, set the following repository secrets in GitHub:
- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`

The workflow uploads the obfuscation mapping as an artifact; keep that artifact restricted.
