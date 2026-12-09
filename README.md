# Muhammad Arslan — Premium 3D Portfolio

A responsive VLSI / Physical Design engineering portfolio featuring a custom interactive Three.js semiconductor package, animated technical visuals, project gallery, skills, experience timeline and contact links.

## Files
- `index.html` — page content and structure
- `styles.css` — premium dark visual system, responsive layout and motion
- `script.js` — interactive 3D chip and navigation
- `Muhammad-Arslan-CV.pdf` — résumé linked from the site root
- `assets/Muhammad-Arslan-CV.pdf` — copy for asset organization

## Preview locally
Run a local server in this folder:
```bash
python -m http.server 8000
```
Open `http://localhost:8000`. Three.js and Google Fonts are loaded from CDNs, so internet access is required for the 3D model and web fonts.

## Update the existing GitHub Pages repository
1. Extract this ZIP.
2. Open your existing repository on GitHub.
3. Click **Add file → Upload files**.
4. Upload and replace `index.html`, `styles.css`, and `script.js`.
5. Keep your existing `Muhammad-Arslan-CV.pdf` in the repository root. This new source also includes the same PDF.
6. Commit the changes to `main`.
7. GitHub Actions should automatically rebuild the Pages site. Check **Actions → pages build and deployment**.

Do not create a new repository or change Pages settings if the current deployment is already configured to use `main` and `/ (root)`.

## Before publishing
- Replace the generic GitHub profile URL in the Contact section with your actual GitHub profile URL.
- Confirm email and LinkedIn details.
- Check the CV is the version you want public.
