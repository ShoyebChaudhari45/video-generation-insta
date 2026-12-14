# techwith_shoy studio
Hinglish 3D tech reels + lead-magnet PDFs for @techwith_shoy. **Start with `CLAUDE.md`** (rules + workflows), then `docs/REEL_LOG.md`.

```
python engine/render.py reels/Y_pharma test 3 25                   # preview stills
python tools/transcribe.py reels/Y_pharma/ev_u/raw.wav reels/Y_pharma/ev_u/align.json
python tools/make_reel.py reels/Y_pharma Y_pharmacy_website_rule   # full video -> out/
```
