# Turf of Angel web illustrations

The editable layout is in TurfOfAngel/src/components/Ranch.tsx and Ranch.css. Each subject, the pasture, text and buttons have separate layers. Local master PNGs in this folder stay out of the Pages build. Publish only the optimized artwork under TurfOfAngel/public/ranch.

- NovelAI 4.5 Full. Keep ranch and pony from the landing page. The album and choice portraits use new art.
- Encode ranch.png as pasture.webp at quality 91. For pony use format=rgba,colorkey=0x00ff00:0.28:0.14,despill=type=green,scale=768:-1:flags=lanczos at quality 91.
- Album backgrounds in order are morning, hello, gallop, gate, works, dusk. Scale to 610px wide with Lanczos, WebP quality 90.
- Independent portraits are guide and host for morning, coach for gallop, racegirl for gate, grace and imp for the two choices. Use format=rgba,colorkey=0x00ff00:0.24:0.16,despill=type=green,scale=540:-1:flags=lanczos at quality 90.
- Use Scene and Ranch.css as the editable composition. Test JA and EN at 320, 390, 768, 1024 and 1440px.
