---
name: cobalt-pulse
description: Edit a vertical short with the Cobalt Pulse Remotion template. Blue kinetic titles, synchronized word captions, moving photo pairs and row highlights for tutorials. Use for Cobalt Pulse edits, setup, previews and MP4 exports.
---

# Cobalt Pulse

Use [Bahasa Indonesia](README.md) or [English](README.en.md) for commands, timing units and layer conventions. The composition is `CobaltPulse`. Its editable example is [example.json](example.json).

1. Use an isolated working copy of this whole directory for each job. Keep the installed skill, originals and example untouched. Review the local scripts, then run `npm run setup` inside the copy with Node 22+ and npm. If asked only for installation, check the demo with `npm run still -- --frame=30` and stop there.
2. For an edit, inspect the supplied footage and choose the final cut before generating overlays. Use the final 9:16 cut at 30 fps. Measure its frame count. Use supplied timings or transcribe the final audio with an available authorized tool. Never infer quotes, claims or personal data from the demo. Keep footage, transcripts, credentials and outputs out of Git and external services unless specifically authorized.
3. Run `npm run footage -- "path/to/cut.mp4" 210 "TITLE"` with the real frame count and title. Optionally append the path to a JSON word array from the guide. This starts a clean timeline without demo content. Edit `src/project.json`. Keep one continuous voice track, including during inserts. Use the `audio` override for a separate mix. Check for double music.
4. Use one short uppercase title and a white chip on the opening beat. Pair images only when both relate to the spoken line. Keep the blue accent on the current word. Use a guide when someone names a specific row. For PNG masks keep the person transparent and the background opaque so only the graphic is cut away. For an exact behind-subject effect use an aligned transparent video or create per-frame masks with an available local segmentation tool. If neither is available, use the regular video layout and disclose the difference. Never reuse masks or highlight coordinates from another cut.
5. Retain only approved CTA text. Match each highlight to the original image coordinates and its spoken cue. Keep caption groups short. Run `npm run check` and inspect stills around cuts, edges, long lines, row changes and the closing action. Change frame numbers as needed. Check both sides of camera moves.
6. For a requested export run `npm run render` in a fresh output directory. Verify the MP4 plays, check the audio against first and last cues and inspect 1080 × 1920, 30 fps and track duration with a media probe. Report the file location and any missing capability. Do not post or push the edit.
