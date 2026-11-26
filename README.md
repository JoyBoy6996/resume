# Shivakrishna Reddy Japa — 3D Portfolio

A responsive, dark-futuristic software engineer portfolio with a lightweight interactive Three.js hero scene.

## Run locally
This is a static site using browser ES modules. Run it through a local web server (not by opening `index.html` as a `file://` URL).

### Python
```bash
python -m http.server 5173
```
Then open http://localhost:5173

### Node
```bash
npx serve .
```

## Deploy
Upload the project folder to Netlify, Vercel (static output), GitHub Pages, Cloudflare Pages, or any static hosting provider. No build step is required.

## Included
- Responsive desktop/tablet/mobile layout
- Interactive Three.js hero object, pointer response and orbit geometry
- Scroll progress, reveal transitions and mobile navigation
- Skills, projects, education/career timeline and contact links
- Reduced-motion support
- Resume download at `assets/Shivakrishna_Resume.pdf`

## Before publishing
1. Confirm the career timeline and employer wording in `index.html`.
2. Replace the generic GitHub project links with each repository's direct URL if available.
3. Add a profile photograph only if desired.
4. Test the resume download and all social links on the deployed domain.

The Three.js module and Google Fonts are loaded from CDNs, so the 3D hero and web fonts require an internet connection. If WebGL is unavailable, the rest of the portfolio remains usable.
