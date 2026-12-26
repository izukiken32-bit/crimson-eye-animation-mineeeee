# Crimson Eye Animation

A lightweight, mobile-first procedural eye animation with touch/mouse tracking and CRT/VHS-style signal effects. No frameworks, external fonts, or runtime network requests.

## Files
- `index.html`: page structure
- `style.css`: responsive layout and CRT overlays
- `script.js`: canvas eye rendering, pupil tracking, glitch animation, fullscreen control
- `.github/workflows/pages.yml`: GitHub Pages deployment workflow

## Run
Open `index.html` in a modern browser, or enable GitHub Pages to publish the site.

## Publish with GitHub Pages (Android)
1. Open this repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Open **Actions** and allow the Pages workflow to run.
5. The public site will be at `https://izukiken32-bit.github.io/crimson-eye-animation-mineeeee/`.

## Performance notes
The canvas is capped at 1.5× device pixel ratio to reduce fill cost on mobile GPUs. Animation uses requestAnimationFrame, a bounded frame delta, and no perpetual timers. The renderer uses native Canvas 2D only.
