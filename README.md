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

Push `main`. GitHub Pages serves this directory from `main / root`. In repository **Settings → Pages**, select **Deploy from a branch**, `main`, `/ (root)`. The `.nojekyll` file disables Jekyll processing.
