# Scene engine (scene.html)

Single HTML page: Three.js (r160) world + DOM overlay, rendered frame-by-frame by `render.py` (Playwright) at 720×1280, upscaled to 1080×1920 by ffmpeg.

## Timeline data — tl.json
- `S[i]` = start time (s) of caption phrase i · `C[i]` = [start,end] · `W[i]` = words [text,t0,t1,isKey] · `E.endcard`, `E.total`.
- Everything in the scene is timed with `S[i]`, so visuals always land on the spoken word.

## Key pieces inside the module script
- **Helpers:** `P(t,start,dur)` 0→1 progress, `eo/eio/back` easings, `lerp`, `cl`.
- **Camera:** `K=[[time,[pos],[lookAt]],...]` — the camera eases (1.3–1.5 s) INTO each pose starting at that key's time.
- **World:** build meshes once (RoundedBoxGeometry, CanvasTexture screens, sprites with GLOW). Toggle `visible` and animate in `renderAt(t)`.
- **Overlays:** `ui(t)` returns HTML: `centered(t,t0,t1,html,y)`, `el(html,style)`, `pop()`, `out()`, `ic(name,color,size)` (lucide icons), `.glass` cards, `.pill mint/blue/coral/amber/dark`.
- **Captions:** `captions(t)` — automatic from tl.json (bottom-center, key words get blue pills).
- `window.renderAt=(t)=>{...; captions(t); ui(t); R.render(scene,cam)}` and `window.ready=true`.

## Gotchas learned
- Portrait frame is narrow: at camera distance d the visible width ≈ 0.5·d. Keep side-by-side objects within ±0.5·d/2.
- Canvas fonts: only IDX/IDB/ISB/JBB/JBM are loaded — use those names or text falls back to serif.
- Never feed negative t into curves (`getPoint`) — wrap with modulo +1.
- Big glow sprites wash the frame — keep scale ≤ 2× object and opacity ≤ 0.6.
- Test-render 8–15 frames and LOOK at them before every full render.
