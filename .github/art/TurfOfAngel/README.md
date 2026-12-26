# Turf of Angel web illustrations

The editable layout is in TurfOfAngel/src/components/Ranch.tsx and Ranch.css. Each subject, the pasture, text and buttons have separate layers. Local master PNGs in this folder stay out of the Pages build. Publish only the optimized artwork under TurfOfAngel/public/ranch.

- NovelAI 4.5 Full. Keep ranch and pony from the landing page. The album and choice portraits use new art.
- Encode ranch.png as pasture.webp at quality 91. For pony use format=rgba,colorkey=0x00ff00:0.28:0.14,despill=type=green,scale=768:-1:flags=lanczos at quality 91.
- Album backgrounds in order are morning, hello, gallop, gate, works, dusk. Scale to 610px wide with Lanczos, WebP quality 90.
- Independent portraits are guide and host for morning, coach for gallop, racegirl for gate, grace and imp for the two choices. Use format=rgba,colorkey=0x00ff00:0.24:0.16,despill=type=green,scale=540:-1:flags=lanczos at quality 90.
- Use Scene and Ranch.css as the editable composition. Test JA and EN at 320, 390, 768, 1024 and 1440px.

## Game screens and prize money

- Playbook.tsx and Playbook.css compose the first race, training and prizes sections independently from the album. Keep the illustrations separate from the actual captures.
- App Store id 6754843679, JP and US iPhone screenshots 01 to 05 (Home, Training, race, Shop, Facility). Fit the full 900x1800bb image rendition to 670px wide, Lanczos, WebP quality 87. Publish as play/{ja,en}-{0..4}.webp.
- Local original PNG layers are sprint (1216px wide), timer, cheer and cup. Portraits and cup use the same chroma key as the album, with 580px width. Export all four as WebP quality 90.
- Verify opening and closing the viewer, previous/next, changing languages and switching expenses on desktop and mobile layouts.
