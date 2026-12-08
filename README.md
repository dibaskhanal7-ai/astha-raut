# Astha Raut portfolio

Static, buildless front end. The dependency-free build validates local references and copies the site to dist.

## Local preview

Use Node.js 22 or newer.

```sh
npm run build
npm run preview
```

Open http://127.0.0.1:4173.

## GitHub Pages

Create a GitHub repository and add its URL as the origin remote. In repository Settings  Pages, set Source to GitHub Actions. From the main branch, run:

```sh
npm run deploy
```

The command pushes main, and the included workflow builds and deploys it. Confirm promotion and the public URL in the repository's Actions tab. If extracting the source ZIP, initialize your own Git repository first with `git init -b main`, then stage and commit the files.

## Content

The four concept projects have runnable browser demos. Their GitHub source link resolves for standard GitHub Pages URLs on the main branch. Add Astha's recipient email and exact public issuer verification URLs in the settings object in app.js. The contact form prepares a draft in the visitor's email app. To receive submissions directly from the site, connect a form endpoint and update the confirmation to reflect the endpoint response.


