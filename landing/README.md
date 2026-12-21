# HabitArc landing page

Served at `/landing` (Vercel does not resolve a folder address with a trailing slash, so links use `/landing/index.html`). `index.html` in the project root sends new browser visitors here; signed-in users and the installed app skip it.

The story: every evening somebody says "tomorrow", a light in the castle goes out. An old keeper on the jetty hands the visitor a lamp, a companion comes along, and the road leads through town, forest and long steps up to the castle, where one small plan lights it again.

- `index.html`, `page.js`, `sound.js`: the page, its cards and its sounds.
- `src/`: the three.js world. `world.js` is built from it and must not be edited by hand.
- `art/`: figures, trees and gate; `art/crew/` the portraits, `art/scenes/` the painted skies.
- `assets/open-wide.webp` and `open-tall.webp`: a picture of the first scene, shown until the world is ready.

Build the world after changing `src/` (three 0.170 and esbuild must be installed outside this repository or as dev tools):

    npx esbuild landing/src/world.js --bundle --format=esm --minify --target=es2022 --outfile=landing/world.js

`src/px.js`, `src/kit.js`, `src/fx.js` and `src/post.js` come from Lemo-Opuscar (MIT, see `src/LICENSE-lemo-opuscar.txt`).
