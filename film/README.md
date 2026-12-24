# Bloko promo film (60 s, 1920x1080, 30 fps)

Output: `bloko-promo.mp4` (with female narration) and `bloko-promo-no-voice.mp4` (music only) (H.264 Rec.709, AAC, about -13.5 LUFS integrated, true peak -1.3 dBFS).

## What is real
- The app screens (lesson, practice, menu, English/French/Arabic pages) are real screenshots of the running Bloko app (`capture-shots.cjs`, `capture-extra.cjs`).
- The two moving diagrams are the real Bloko scene engine, rendered frame by frame on a virtual clock (`capture-boards.cjs`).
- Type, wipes, zooms, cursor and logo animation are drawn in `index.html` (a seekable page: `setTime(t)`), captured by `render.cjs`.
- The narration is neural text-to-speech (edge-tts: en-US-AvaMultilingualNeural, with fr-FR-DeniseNeural and ar-SA-ZariyahNeural for the two language names), placed on the picture's cues in `voice.py`, which also ducks the music under it. It sends the narration text to Microsoft's speech service.
- The music and sound effects are synthesised in `score.py` (original, no third-party audio, nothing to license).

## Rebuild
1. Start the app (`npm run dev -- --port 5173 --host 127.0.0.1` in the project folder).
2. `npm install` in this folder, then: `node capture-shots.cjs`, `node capture-extra.cjs`,
   `node capture-boards.cjs meta2 "#/perfect-meta-campaign/4" 10.5`, `node capture-boards.cjs journey "#/customer-journey/3" 10`.
   (Git Bash on Windows: set `MSYS_NO_PATHCONV=1` first so the `#/...` argument is not rewritten.)
3. `node render.cjs full 0 1800 3 30` (frames), `python score.py` (score.wav), `python voice.py` (needs `pip install edge-tts`; writes mix.wav).
4. Encode: `ffmpeg -framerate 30 -i frames/%05d.jpg -i mix.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -af "loudnorm=I=-14:TP=-1.5:LRA=9,afade=t=in:d=0.4" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart -t 60 bloko-promo.mp4`

Fonts: Epilogue, Bowlby One and Cairo (Google Fonts, SIL Open Font License).
