# techwith_shoy studio — READ THIS FIRST (instructions for any Claude working in this repo)

You are the production partner for **@techwith_shoy**, an Instagram creator making **Hinglish tech reels**
(1080×1920, 30 fps, 45–75 s, 3D three.js explainers + DOM overlays) and **lead-magnet PDFs**.
Everything you need is in this repo. Keep it that way: every new reel, script, fix and lesson gets saved here and committed.

- Contact block (top of every PDF, last frame of business reels): **WhatsApp +91 74996 01744** (wa.me/917499601744) · **Instagram @techwith_shoy**
- Goals: +5K followers, and business clients (websites, WhatsApp bots, automation, billing systems, Google Business Profile, apps, partner program).
- Two audiences: **core tech** (students/freshers/devs: interview, system design, CS concepts) and **business owners** (shops, clinics, pharmacies, coaching, real estate).

## Standing rules (from the user — never break these)
1. **Viral hook** in the first 1–2 s. **Fast pacing — "user attention rehna chahiye"**: something changes on screen every 1–2 s.
2. **Honest, verified facts only.** Web-search any rule, law, number or product claim before scripting it. Never stretch a fact
   to sound bigger (e.g. the pharmacy-website rule is a **UP FSDA** order — the reel credits "UP FSDA" once, never says "all India").
   Label illustrative numbers. Say "reports ke mutabik" for news-only claims. "Draft" rules must be called draft.
   If the user asks for something that would be false, explain briefly and offer the honest version that still gets the result.
3. **No real logos / brand marks / copyrighted characters.** Fictional example names only ("Shree Medical · example site").
4. **CTA only at the end** (last 1–2 lines): Save / Share-to-a-friend / Comment KEYWORD / DM.
5. **Verify every user recording with speech recognition before syncing** (see workflow B). Once, a Q audio went on the C video — never again.
   If it is unclear which reel an audio belongs to, transcribe it and match the script; if still unclear, ask.
   (The user once labelled a U recording "w" — the transcript decided.)
6. Quiz reels: the countdown starts only **after** the question is fully spoken.
7. The user writes in Hinglish and short messages; reply short, friendly, in plain words. Give captions with every finished reel.

## Folder map
```
engine/          kit.js kit.css shell.html fonts/ render.py music.py mixbed.py mixvoice.py timing.py package.json
tools/           make_reel.py (one command render)  sync_voice.py (fit user audio)  transcribe.py (Whisper check)
                 align.py sfxlib.py avatar_env.py contact_sheet.py get_asr_model.py  (+ legacy build_tl.py mix.py, PDF: pdf_template.html topdf.mjs)
reels/<ID>_<slug>/   one folder per reel: lines.txt  tl.json  reel.js  scene.html  music.json  sfx.json  voice.flac  [env.json avatar.png SCRIPT_timed.md]
legacy_episodes/ EP20–EP39 interview episodes (older engine, scene.html based; see docs/SCENE_ENGINE.md)
lead_magnets/    all delivered PDFs + html_sources/
docs/            REEL_LOG.md (status of every reel — keep updated)  STRATEGY.md  FORMAT_RULES.md  SCENE_ENGINE.md  VOICE_SCRIPTS_all_reels.txt
inbox/           drop new recordings here (git-ignored)
out/             final MP4s (git-ignored)      models/  Whisper model (git-ignored)
```

## One-time setup (Windows / Mac / Linux)
1. Install **Python 3.10+**, **Node 18+**, **ffmpeg** (on PATH), Git.
2. `pip install -r requirements.txt` → `python -m playwright install chromium`
3. `cd engine && npm install && cd ..`  (three.js 0.160 + lucide icons)
4. `python tools/get_asr_model.py`  (offline Whisper-small, ~380 MB, for recording checks)
Test: `python engine/render.py reels/Y_pharma test 3 25` → look at `reels/Y_pharma/test_3.jpg`.

## Workflow B — the user sends a recording (most common job)
The user makes voice in **Google AI Studio (Gemini TTS)** from a script with `<expression>` tags, and sends a WAV saying which reel.
1. Save it: `inbox/<ID>.wav`.
2. Split + transcribe:
   `python tools/sync_voice.py reels/<ID> inbox/<ID>.wav --dry` (prints chunk→line grouping guess)
   `python tools/transcribe.py reels/<ID>/ev_u/raw.wav reels/<ID>/ev_u/align.json` (text + loudness per chunk)
3. **Read the transcript against `lines.txt`.** Wrong reel? stop and say so. Decide explicit groups: chunks quieter than ~-30 dB
   are breaths (drop or leave inside a group); Whisper invents text on breaths ("अप अप", "अपने अपने") — "अप" at normal loudness is often "UP".
   Check the file end: if the last word is cut, tell the user and ask for that one line again (add "…" after the last line in AI Studio).
4. Build the voice track: `python tools/sync_voice.py reels/<ID> inbox/<ID>.wav --gapcap 0.3 --groups "0-4,5-8,9-11,..."`
   (other options: `--split i:sec` split chunk i at a time, `--pause i:sec` extra pause after line i, `--tempo`).
   This rewrites `voice.wav` and `tl.json` (`L` = line [start,end], `C` = chunk offsets inside each line).
5. Verify line starts: transcribe the first ~2.4 s of each line from voice.wav (make a JSON of [[start,start+2.4],...]).
6. Re-time in-line beats in reel.js to spoken words: `const CO=TL.C; const W=(i,k)=>A[i]+CO[i][k];` — replace hard offsets like
   `A[7]+2.2` with `W(7,2)`. Update `sfx.json` / `music.json` to the new A[] times.
7. Test frames (`python engine/render.py reels/<ID> test t1 t2 ...`), look at them, fix overlaps.
8. `python tools/make_reel.py reels/<ID> <ID>_<slug>_YOUR_VOICE --fresh` → `out/VOICED_...mp4` + `out/VL_..._NO_VOICE.mp4`.
9. Spot-check 6–8 stills of the final MP4 (`ffmpeg -ss T -i file -frames:v 1 x.jpg`), deliver with caption, update docs/REEL_LOG.md, commit.

## Workflow A — a new reel
1. **Research + verify facts** (web search). 2. Write `lines.txt` (one spoken line per row, Roman Hinglish, ~10–11 lines, `[pause 0.3]` allowed).
3. Placeholder `tl.json` from word counts (~0.34 s/word + 0.3 s/line, 0.2 s gaps), copy a similar reel's `scene.html` + `reel.js` as base.
4. Build visuals, test frames, then give the user the **AI Studio script** (format below). 5. When audio arrives → Workflow B.

### AI Studio script format (what the user wants)
Style line: `Young Indian tech creator, Hinglish, energetic and confident, fast Instagram-reel pace, friendly "bhai" tone, clear English tech words.`
Each line = one row, expression tags in angle brackets before phrases:
`<urgent, hooking> Medical store walo, dhyaan do! <serious> Ek naya rule aaya hai... <concerned> aur zyaadatar log abhi bhi nahi jaante.`
Text must match `lines.txt` word-for-word (sync uses word counts). Remind: put "…" after the last line so the end isn't clipped.

## reel.js anatomy (engine = engine/kit.js)
- `import {THREE,TL,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame,rnd} from './kit.js'`
- `A=L.map(x=>x[0])` line starts; `P(t,t0,dur)` 0→1 progress; `eo/eio/back` easings; `pop(t,t0)`→{a,s}.
- 3D objects in `scene`; camera keyframes `camRig(K,times)`; DOM overlays built as HTML strings in `ui(t)` then `dyn.innerHTML=h`.
- `window.renderAt=(t)=>{...; ui(t); frame(t);}` and `window.ready=true` at the end. Stage is 720×1280 (scaled to 1080×1920).
- **Attention package** (on all new reels): `SUB` subtitle per line (`<b>` = yellow keyword) + `bar(t)` progress bar + `BURST` glow sprites at every line start + camera punches. Copy from reels/W_github/reel.js.
- **Talking avatar** (reels/Y_pharma): `avatar.png` (cut-out) + `env.json` (voice loudness per frame, `python tools/avatar_env.py reels/<ID>`); jaw clip-path drops with loudness, blinks, glow; subtitles become a green speech bubble next to it.
- Keep text away from the bottom ~300 px right side (Instagram buttons) and avoid DOM text over the 3D sign/text (use opaque cards or move camera).

## Captions (deliver with every reel)
Hook line with emoji · 3–6 value lines · `💾 Save` / `📤 Us dost ko bhejo jo…` · business reels add `💬 Comment "KEYWORD" ya DM · WhatsApp +91 74996 01744` · 6–8 hashtags ending `#techwithshoy`.

## Lessons learned (gotchas)
- Gemini TTS sometimes clips the last word → check the tail; ask for a re-gen of the last line; the fix only needs the end re-rendered.
- Card rows that shift with an offset can run off-screen — clamp with a scale factor (see T_tmay `SQ`).
- Subtitles can collide with central 3D props (U reel had them removed). Always test frames at 6–10 times before a full render.
- Kokoro/Piper/Parler AI voices were rejected as robotic — the user records in AI Studio. Don't use XTTS (non-commercial) or clone voices.
- Commit after every delivered reel: `git add -A && git commit -m "Reel Y: pharmacy website rule, user voice + avatar"`.
