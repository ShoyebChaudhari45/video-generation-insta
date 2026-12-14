# Z_browser_google — build notes

## Music (non-standard for this reel)
User explicitly chose the real track `references/music/ref_track.mp3` (Eminem — "Without Me [Instrumental]", (C) 2002 Aftermath
Records) as the actual background music, accepting the copyright/account risk on Instagram. This is **not** the studio's usual
procedural `engine/music.py` bed — do not run that script for this reel, it will overwrite `_music.wav` with synth pads.

Analysis (see `docs/reference_notes_ref_reel.md`): 112 BPM, key G minor, flat/consistent energy from ~4 s to the end (no drop
anywhere), so any 55–65 s window works. Use **0:00** as the start (the track's own ~3 s near-silent filter-sweep intro lines up
with our hook card, then the riff hits right as "Google.com type kiya…" lands).

**When tl.json is final (after Workflow B re-timing with real voice), build the bed by hand instead of `engine/music.py`:**
```
ffmpeg -y -i references/music/ref_track.mp3 -t <tl.json total> -af "afade=t=out:st=<total-1>:d=1" -ar 48000 -ac 2 reels/Z_browser_google/_music.wav
python engine/mixbed.py reels/Z_browser_google   # adds sfx on top of our _music.wav -> bed.wav
python engine/mixvoice.py reels/Z_browser_google # adds voice.wav -> mix_voice.wav
python tools/make_reel.py reels/Z_browser_google Z_browser_google_YOUR_VOICE --skip-sound --fresh
```
(`--skip-sound` on the final command stops `make_reel.py` from calling `engine/music.py` and overwriting our hand-built bed; we
already ran the mixbed/mixvoice steps above ourselves.)

## Avatar
`avatar.png` (740×740, transparent) is a cutout of `my image animated.png` (rembg `u2net_human_seg` + alpha matting), desaturated
to remove red colour-bleed from the original red backdrop reflecting onto the hair. Crop box from the raw cutout: `(175,20,1105,950)` → resized to 740×740.
Sunglasses hide the eyes, so the `avatar()` function in `reel.js` has **no blink layer** (removed vs. the Y_pharma template) —
only the jaw clip-path + mouth-opening rectangle, driven by `env.json` loudness per frame, same as Y_pharma.

Jaw clip-path polygon and mouth-box coordinates were hand-fit to this specific photo (not reusable as-is for a different avatar
photo): polygon `258,528 295,483 372,485 449,483 486,523 468,615 278,615`, mouth box `left:308 top:490 width:128`.

## tl.json / env.json status
`tl.json` is currently the **placeholder** from `engine/timing.py` (word-count timing, total 66.25 s) — slightly over the 55–65 s
target, fine to trim once real voice timing locks it in. `env.json` is currently a **silent placeholder** (all zeros, mouth
closed) so test frames render; once `inbox/<id>.wav` arrives, run Workflow B (`sync_voice.py` → `transcribe.py` →
`tools/avatar_env.py reels/Z_browser_google` to regenerate the real `env.json`) before the final render.
