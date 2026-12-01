import { mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('./', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
let html = await read('index.html');

// Inline each local dependency so the result works directly from disk.
for (const [tag, path] of [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)]) {
  const css = await read(path);
  html = html.replace(tag, () => '<style>\n' + css + '\n</style>');
}
for (const [tag, path] of [...html.matchAll(/<script src="([^"]+)"><\/script>/g)]) {
  const js = (await read(path)).replace(/<\/script/gi, '<\\/script');
  html = html.replace(tag, () => '<script>\n' + js + '\n</script>');
}
const imagePath = 'assets/voltis.webp';
const image = await readFile(new URL(imagePath, root));
html = html.replace('data-background-image="' + imagePath + '"',
  () => 'data-background-image="data:image/webp;base64,' + image.toString('base64') + '"');
const license = await read('node_modules/reveal.js/LICENSE');
html = html.replace('</html>', () => '<!-- Reveal.js MIT License\n' + license + '\n-->\n</html>');
await mkdir(new URL('dist/', root), { recursive: true });
await writeFile(new URL('dist/Detektei-Sterling-Session-0.html', root), html);
console.log('Fertig: dist/Detektei-Sterling-Session-0.html');
