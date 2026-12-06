import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const assets = path.join(dist, 'assets');

// pnpm can leave esbuild's optional binary package behind a junction on Windows.
// Use the real executable directly when the normal lookup fails.
function findPnpmEsbuildBinary() {
  const store = path.join(root, 'node_modules', '.pnpm');
  if (!existsSync(store)) return null;
  const packageDir = readdirSync(store).find((name) => name.startsWith('@esbuild+win32-x64@'));
  if (!packageDir) return null;
  const binary = path.join(store, packageDir, 'node_modules', '@esbuild', 'win32-x64', 'esbuild.exe');
  return existsSync(binary) ? binary : null;
}

const esbuildBinary = findPnpmEsbuildBinary();


const html = `<!doctype html>
<html lang="ru" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#071018" />
    <meta name="color-scheme" content="dark light" />
    <meta
      name="description"
      content="Неофициальная живая витрина Telegram UI Kit: React-компоненты в стиле Telegram, тёмная и светлая темы, формы, шторки и готовые сценарии."
    />
    <meta property="og:title" content="tgui showcase — неофициальная витрина Telegram UI Kit" />
    <meta
      property="og:description"
      content="React-компоненты с характером Telegram. Живые примеры, исходный код и темизация в CSS-переменных. Неофициальный демо-проект."
    />
    <meta property="og:type" content="website" />
    <title>tgui showcase — неофициальная витрина Telegram UI Kit</title>
    <link rel="icon" href="./favicon.svg" type="image/svg+xml" />
    <script>
      (() => {
        try {
          const stored = localStorage.getItem('tgui-showcase-theme');
          document.documentElement.dataset.theme = stored === 'light' ? 'light' : 'dark';
        } catch (_) {
          document.documentElement.dataset.theme = 'dark';
        }
      })();
    </script>
    <link rel="stylesheet" href="./assets/main.css" />
  </head>
  <body>
    <div id="root"></div>
    <noscript>Для интерактивной витрины нужен JavaScript.</noscript>
    <script src="./assets/main.js"></script>
  </body>
</html>
`;

await rm(dist, { recursive: true, force: true });
await mkdir(assets, { recursive: true });
await cp(path.join(root, 'public'), dist, { recursive: true });

const notices = path.join(root, 'THIRD_PARTY_NOTICES.txt');
if (existsSync(notices)) {
  await cp(notices, path.join(dist, 'THIRD_PARTY_NOTICES.txt'));
}

const esbuildArgs = [
  'src/main.jsx',
  '--bundle',
  '--outdir=dist/assets',
  '--entry-names=[name]',
  '--asset-names=[name]-[hash]',
  '--format=iife',
  '--target=chrome100,safari15,firefox100',
  '--jsx=automatic',
  '--minify',
  '--legal-comments=none',
  '--metafile=dist/esbuild-meta.json',
  '--loader:.woff2=file',
  '--loader:.svg=file',
  '--define:process.env.NODE_ENV="production"',
  '--log-level=info',
];

let command = esbuildBinary;
let commandArgs = esbuildArgs;

if (!command) {
  command = process.execPath;
  commandArgs = [path.join(root, 'node_modules', 'esbuild', 'bin', 'esbuild'), ...esbuildArgs];
}

const result = spawnSync(command, commandArgs, { cwd: root, stdio: 'inherit' });

if (result.error) throw result.error;
if (result.status !== 0) throw new Error(`esbuild failed with exit code ${result.status}`);

const meta = JSON.parse(await readFile(path.join(dist, 'esbuild-meta.json'), 'utf8'));
await rm(path.join(dist, 'esbuild-meta.json'), { force: true });

const outputs = Object.keys(meta.outputs);
const jsFile = outputs.find((file) => file.endsWith('.js'));
const cssFile = outputs.find((file) => file.endsWith('.css'));

if (!jsFile || !cssFile) {
  throw new Error('Unexpected build output: js or css bundle is missing');
}

const jsName = path.basename(jsFile);
const cssName = path.basename(cssFile);

let finalHtml = html
  .replace('./assets/main.css', `./assets/${cssName}`)
  .replace('./assets/main.js', `./assets/${jsName}`);

await writeFile(path.join(dist, 'index.html'), finalHtml, 'utf8');

const size = (await readFile(path.join(dist, 'index.html'))).byteLength;
console.log(`\nStatic site ready: ${path.join(dist, 'index.html')} (${(size / 1024).toFixed(1)} kB html)`);
console.log(`JS: assets/${jsName}`);
console.log(`CSS: assets/${cssName}`);
