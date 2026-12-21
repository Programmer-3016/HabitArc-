// Gradle consumes one literal, repository-relative path per line.
// Read only the shell declaration; never execute service-worker code at build time.
import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const sw = readFileSync(resolve(root, 'sw.js'), 'utf8');
const shell = sw.match(/const SHELL_ASSETS\s*=\s*\[([\s\S]*?)\];/)?.[1];
if (!shell) throw new Error('Missing SHELL_ASSETS in sw.js');

const paths = new Set([
    'landing/assets/jersey-10.woff2',
    'icons/arc-face.png',
    'offline.html',
    'icons/pwa-screen-desktop.png', 'icons/pwa-screen-mobile.png',
    'icons/skies/s1-golden.webp', 'icons/skies/s1-sky-mask.png',
    'icons/skies/s1-rain-day.webp', 'icons/skies/s1-rain-eve.webp',
    'icons/skies/s1-rain-night.webp',
    // The station on the onboarding page. The web loads these on demand, so sw.js does not list them.
    ...Array.from({ length: 25 }, (_, i) => `icons/onboarding/train-${String(i).padStart(2, '0')}.webp`),
]);
for (const [, path] of shell.matchAll(/['"]\/([^'"]+)['"]/g)) {
    if (path === 'pwa-register.js') continue; // Native assets ship with the APK.
    const frontEnd = /^[a-zA-Z0-9_-]+(?:\.generated)?\.(?:html|js|css)$/.test(path);
    const icon = /^icons\/(?:[\w-]+\/)*[\w-]+\.(?:png|svg|webp)$/.test(path);
    if (!frontEnd && !icon && path !== 'logo.png' && path !== 'manifest.webmanifest') {
        throw new Error('Unapproved Android asset: ' + path);
    }
    paths.add(path);
}
for (const required of ['index.html', 'Dashboard.html', 'Onboarding.html', 'app.js', 'native-reminders.js']) {
    if (!paths.has(required)) throw new Error('Missing Android asset: ' + required);
}
for (const path of paths) {
    const file = resolve(root, path);
    if (!lstatSync(file).isFile() || realpathSync(file) !== file) {
        throw new Error('Expected an ordinary local asset: ' + path);
    }
}
console.log([...paths].sort().join('\n'));
