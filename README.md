# Muhammad Arslan — Portfolio Website

A responsive, dark-themed engineering portfolio with an interactive Three.js semiconductor-chip hero scene.

## Contents

- `index.html` — page structure and portfolio content
- `styles.css` — responsive visual styling and animations
- `script.js` — interactive 3D chip scene and mobile navigation
- `assets/Muhammad-Arslan-CV.pdf` — résumé linked from the hero section

## Run locally

Because the 3D scene uses JavaScript modules, serve the folder through a local web server (rather than opening `index.html` directly).

### Python
```bash
python -m http.server 8000
```
Then open http://localhost:8000

### VS Code
Install the Live Server extension, right-click `index.html`, and select **Open with Live Server**.

The Three.js module and Google Fonts are loaded from CDNs, so an internet connection is needed for those resources.

## Publish with GitHub Pages

1. Create a GitHub repository, for example `muhammad-arslan-portfolio`.
2. Upload all files and folders from this project. Keep `index.html` at the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for the deployment and open the URL shown in the Pages settings.

Your site will normally be available at:
`https://YOUR-GITHUB-USERNAME.github.io/muhammad-arslan-portfolio/`

For a user-site repository named `YOUR-GITHUB-USERNAME.github.io`, the URL is:
`https://YOUR-GITHUB-USERNAME.github.io/`

## Personalize before publishing

- Update the GitHub link in the Contact section to your actual GitHub profile.
- Confirm the LinkedIn URL and email address.
- Review the résumé PDF in `assets/`.
- Add project screenshots, GitHub repositories and any public research links when available.
- If you want a custom domain, configure it in **Settings → Pages → Custom domain**.

## Notes

The page is static and does not need a backend, database or paid hosting. The contact email link opens the visitor's email application. No contact form data is collected.
