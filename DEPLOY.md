# Deployment

The site is live at https://husseinbbassam.github.io and deploys automatically.

- **Pull requests** are type-checked and built, but not published.
- **Merging to `main`** builds the site and publishes it to GitHub Pages.

The workflow is in `.github/workflows/deploy.yml`. To redeploy without a code change, open **Actions > Build and deploy site > Run workflow** on GitHub.

## Checking a change locally

```bash
npm install
npm run build
npm run preview
```

GitHub Pages must be set to **Settings > Pages > Source: GitHub Actions**.
