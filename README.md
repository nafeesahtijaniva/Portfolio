# Nafeesah Tijani · Customer Support Specialist portfolio

A static site built with HTML, CSS and JavaScript only. It has no build step and no backend, and is ready for GitHub Pages.

## Folder structure

```
index.html                 Page content and structure
css/styles.css             Design system, layout, responsive rules
js/main.js                 Playbook carousel, document viewer, lightbox, animations
assets/img/                Portrait, case-study screenshots, favicon
assets/pages/              Page previews of each playbook (3 per document) and the résumé
assets/docs/               Full PDFs: 8 playbooks and the résumé
.nojekyll                  Tells GitHub Pages to serve files as-is
```

## Publish on GitHub Pages

1. Sign in at github.com and click **New repository**.
   - Name it `nafeesah-tijani` for a project site, or `<username>.github.io` if you want the site at the root address.
   - Set it to **Public** and click **Create repository**.
2. On the new repository page, click **uploading an existing file**.
3. Drag in **everything inside this folder** (`index.html`, `css`, `js`, `assets`, `.nojekyll`, `README.md`).
   `index.html` must be at the top level of the repository, not inside another folder.
4. Click **Commit changes**.
5. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, then branch **main**, folder **/ (root)**, and click **Save**.
6. Wait one or two minutes, then refresh the page. The live link appears at the top, for example
   `https://<username>.github.io/nafeesah-tijani/`.

## Editing content later

- **Text:** edit `index.html`.
- **Playbook descriptions in the carousel and viewer:** edit the `LIBRARY` list at the top of `js/main.js`.
- **Colours and fonts:** change the variables at the top of `css/styles.css`.
- **Replacing the résumé:** overwrite `assets/docs/nafeesah-tijani-resume.pdf` and keep the same filename.

## Notes

- Fonts load from Google Fonts. Tool logos load from cdn.simpleicons.org. Both work automatically on GitHub Pages.
- The site respects visitors' reduced-motion settings.
