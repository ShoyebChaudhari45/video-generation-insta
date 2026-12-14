# Reference notes — ref_reel.mp4 (Z_browser_google)

Source: `references/ref_reel.mp4`, 55.3 s, 720×1280, 30 fps. Topic: "Claude cloned my whole studio from a GitHub repo" — a tech-interview-adjacent creator reel.
Measured with `ffmpeg fps=1` (55 frames) + scene-cut detect (`select='gt(scene,0.12)'`).

## Hook (first 2 s)
Direct-to-camera line card, no warm-up: "Tumhara Claude behra aur hai —" over the talking avatar, red "BLIND / DEAF / MUTE" status panel already on screen at 0 s. The claim/problem is stated in the first word group, not teased.

## Cuts / pacing
**Zero hard scene cuts** in the whole 55 s (one soft whip transition detected at 49.8 s). The avatar never leaves frame — everything is told through (a) a changing UI/status panel above the avatar and (b) a changing word-group caption, both swapping roughly **every 1 s**, often sub-second when a short word needs its own beat. This matches our own "something changes every 1–2 s" rule but achieves it with *overlay changes*, not *cuts* — useful for us since our 3D-journey format already works the same way (camera/UI changes without jump cuts).

## Caption style
Large bold word-group captions, top-center, white with **gold/yellow keyword highlight** (one key word per group in colour, rest white) — near word-level karaoke pacing (new group every ~1 s, sometimes a single word). No subtitle box/bubble — text sits directly on the dark background. This is close to our `SUB[]` + `<b>` keyword pattern already (W_github/Y_pharma `sub(t)`), just push the per-line word-grouping a little tighter/faster for this one.

## Layout zones
- Top ~0–140 px: caption text (word-group, centered).
- Middle ~140–380 px: the "proof" panel — changes completely every 1–2 s: level meters, unlock badges, a scanning progress bar, a fake browser address bar being "read", an audio-waveform/spectrum view with a red recording dot, a "% match" readout, a Claude-branded card. This is the visual backbone of the whole video — each step of the explained process gets its own mini-UI mockup instead of a generic icon.
- Center-bottom ~400–1000 px: the talking avatar, large, roughly centered, persists the whole video (no cutaways).
- Bottom ~1000–1200 px: end-card swaps to a phone-style comment/follow UI (Instagram comment box mockup) for the CTA.

## Colour mood
Warm dark amber/red-brown gradient background (not our usual cool navy) with a soft vignette; accent colours are warm orange/amber/gold for the UI chrome and gold for caption keywords; green is used only for "success/unlocked" states, red for "locked/blocked" states. Overall mood: moody, screen-recorded, "developer tool" aesthetic.

## CTA placement
Last ~5 s only, per our own rule: "Follow karke comment karo 'REPO' bhej" with a comment-box + follow-button UI mockup replacing the proof panel. Confirms: CTA swap-in at the very end, not before.

## What we borrow for Z_browser_google (pacing/structure only — not their characters, text or branding)
- Keep the avatar on-screen the whole time (we already do this per Y_pharma); vary the **3D scene behind/above it** every 1–2 s instead of cutting, exactly like their panel-swap technique — our DNS→TCP→TLS→HTTP→render journey beats map naturally onto this (one proof panel per concept = one 3D "stage" per network step).
- A step counter ("1/6 … 6/6") plays the same role as their "% match / unlocked" badges — visual proof the explanation is progressing.
- Caption: one keyword per line in a bright colour (we already do `<b>` gold), keep pace at ~1 new line per 4–6 s of speech (our own, slower, spoken-explainer pace — their video has no narration-length constraint, so we do **not** copy their sub-second caption speed, only the "always something new" principle).
- No hard cuts: zoom/camera-rig moves between steps (`camRig`), never a jump cut.

---

## Music reference — ref_track.mp3 (Eminem, "Without Me [Instrumental]", (C) 2002 Aftermath Records)

**Copyright note:** this is a commercial, label-owned track (confirmed via file metadata). The user has explicitly chosen to use it as the reel's actual background music and accepted the copyright/account risk on Instagram (claim, mute, or strike) — this is a deliberate, informed choice, not an oversight. Flagging here for the record.

Analysed with `librosa` (22.05 kHz mono):
- Duration: 251.5 s (4:11).
- Tempo: **~112 BPM**.
- Key: **G (minor)** — chroma peak.
- Energy (RMS, 2 s window / 1 s hop): near-silent 0–3 s (filter-sweep intro), then jumps to a **flat, consistently energetic groove (~0.25–0.29 RMS) from ~4 s to the end** — no big drops or breakdowns anywhere in the 250 s, i.e. any 55–65 s window from ~0:05 onward has the same energy/hook strength as any other.
- 461 beats detected over the track → steady, danceable, unchanging groove (matches the famous looped riff).

**Chosen segment for the reel:** `0:00–0:0X` trimmed to the reel's final length (55–65 s once `tl.json` timing is locked) — start at **0:00** so the ~3 s near-silent filter-sweep intro lands under our hook card (silence → the iconic riff hits right as "google.com type kiya…" lands), then the groove carries the whole explainer with no need to beat-match cuts to a drop (there isn't one). `tools/mix.py`/`music.json` should set `fadeout` over the last ~1 s only (no fade-in needed, the intro already ramps).
