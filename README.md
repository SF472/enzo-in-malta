# Enzo in Malta

A small arcade game for iPhone and Mac browsers. Enzo recovers a fisherman's sail, rides a jet ski, boards a party cruise and plays a DJ set.

## Play it

1. Open Terminal in this folder.
2. Run `node serve.cjs`
3. On the Mac, open http://localhost:4173
4. On an iPhone on the same Wi-Fi, open the "On your iPhone" address the command prints.

Port 4173 is used so it does not clash with apps on 3000 or 3001. To use another port: `PORT=5000 node serve.cjs`.

For full screen on iPhone: Open in Safari → Share → Add to Home Screen → Open as Web App, if offered. Launch from the icon.

## Files

- `index.html` – the page
- `style.css` – menus, score counter and touch buttons
- `art.js` – music, sound effects and all drawing
- `game.js` – the three levels, celebrations, cut-scenes and controls
- `manifest.webmanifest`, `icon-*.png` – Home Screen app details
- `serve.cjs` – tiny local web server (no installs needed beyond Node)
