# HabitArc landing page

Served at `/landing` (Vercel does not resolve a folder address with a trailing slash, so links use `/landing/index.html`). `index.html` in the project root sends new browser visitors here; signed-in users and the installed app skip it.

- `index.html`, `page.js`, `sound.js`: the page, its cards and its sounds.
- `src/`: the three.js town. `world.js` is built from it and must not be edited by hand.

Build the town after changing `src/` (three 0.170 and esbuild must be installed outside this repository or as dev tools):

    npx esbuild landing/src/world.js --bundle --format=esm --minify --target=es2022 --outfile=landing/world.js

`src/px.js`, `src/kit.js` and `src/fx.js` come from Lemo-Opuscar (MIT, see `src/LICENSE-lemo-opuscar.txt`).
