# Alt.cc Visuals

Static GitHub Pages website for **Alt.cc Visuals**, a Minecraft **1.21.11 + Fabric** client.

- No build step.
- No external tracking.
- 3D skin preview uses the vendored MIT-licensed `skinview3d` bundle.
- `skin3d.html`, `skinview3d.bundle.js`, `player-skin.png`, and `altcc.ico` are rendering assets.
- Publish repository contents at the root with GitHub Actions Pages deployment.

## Local preview

```powershell
python -m http.server 8080
```

Open `http://localhost:8080`.

## Deploy

Push `main`. `.github/workflows/pages.yml` builds nothing and uploads this directory to GitHub Pages. In repository **Settings → Pages**, select **GitHub Actions** as the source.
