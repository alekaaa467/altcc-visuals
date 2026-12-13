# Alt.cc Visuals

Static GitHub Pages website for **Alt.cc Visuals**, a Minecraft **1.21.11 + Fabric** client.

- No build step.
- No external tracking.
- Minimalist HappyVisual-style light interface with optional dark theme toggle; no Minecraft-block textures.
- Click GUI demo with categories, search, toggles and sliders; state persists per browser in `localStorage`.
- Client-side accounts: profile name / GitHub login stored in `localStorage` only.
- The 3D skin preview has been removed; the hero uses `altcc-logo.png` instead.
- `altcc-logo.png` is the attached Alt.cc logo and favicon.
- The launcher installer is hosted as a GitHub Release asset: `v3.0/AltLauncher-Setup.exe`.
- Publish repository contents at the root with GitHub Actions Pages deployment.

## Local preview

```powershell
python -m http.server 8080
```

Open `http://localhost:8080`.

## Deploy

Push `main`. GitHub Pages serves this directory from `main / root`. In repository **Settings → Pages**, select **Deploy from a branch**, `main`, `/ (root)`. The `.nojekyll` file disables Jekyll processing.
