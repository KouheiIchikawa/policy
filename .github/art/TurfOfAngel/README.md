# Turf of Angel web illustrations

The editable layout is in TurfOfAngel/src/components/Ranch.tsx and Ranch.css. Each subject, the pasture, text and buttons have separate layers. Local master PNGs in this folder stay out of the Pages build. Publish only the optimized artwork under TurfOfAngel/public/ranch.

- NovelAI 4.5 Full original web illustrations, ranch, pony, angel, devil. Seeds in order: 3406928348, 263443932, 524897550, 484749859.
- Encode ranch.png as pasture.webp with ffmpeg quality 91. For the pony, use format=rgba,colorkey=0x00ff00:0.28:0.14,despill=type=green,scale=768:-1:flags=lanczos at quality 91. For angel and devil use 0.24:0.16, width 540 and quality 92.
- Album source is KouheiIchikawa/turfOfAngel, src/assets/images/bgs. Partners, training, races, building and sunset use NoHorseWarning_bg, training_bg, race_select_bg, facility_bg and title_bg respectively (.mobile.jpg). Naming uses name_input_bg.png. Limit to 600px width and export WebP at quality 85. These are game background illustrations, not screenshots.
- QA covers Japanese and English in Chromium, without physical device testing.
