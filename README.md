# Astha Raut portfolio

[Live site](https://dibaskhanal7-ai.github.io/astha-raut/) · [Repository](https://github.com/dibaskhanal7-ai/astha-raut)

Use the current `main` branch as the source of truth when continuing this project in another GPT or coding environment.

## Local preview

Use Node.js 22 or newer. The build has no package dependencies.

```sh
git clone https://github.com/dibaskhanal7-ai/astha-raut.git
cd astha-raut
npm run build
npm run preview
```

Open http://127.0.0.1:4173. The build validates local asset references, anchor targets, and JavaScript syntax, then copies the site to `dist/`.

## Where to make changes

| Path | What to edit |
| --- | --- |
| `index.html` | Page markup, hero copy, embedded portrait, education, experience, footer, and section-specific styles. |
| `styles.css` | Shared styles, responsive layout, and animation rules. |
| `projects-app.js` | Active browser module. Contains the four doors, role filters, previews, project drawer, embedded certificate images, and contact behavior. |
| `images/` | Checked-in image assets and favicons. |
| `scripts/build.mjs` | Static build and local reference checks. |
| `.github/workflows/deploy.yml` | GitHub Pages build and publishing workflow. |

The gallery contains Web Developer, App Developer, UI/UX Designer, and Content Strategist doors. To publish a real project, add its title and detail to the appropriate door’s `work` array in `projects-app.js`. Empty arrays show suggestions for what to include. Some institution and brand logos are referenced by remote URL. The contact form prepares a draft in the visitor’s email app, with the recipient address configurable in `projects-app.js`.

## Publishing

GitHub Pages is already configured to use GitHub Actions. Push an authorized change to `main` to deploy, then confirm the run in [Actions](https://github.com/dibaskhanal7-ai/astha-raut/actions) and check the live site. After changing an external CSS or JS file, update its version query in `index.html` so returning visitors load the new asset.
