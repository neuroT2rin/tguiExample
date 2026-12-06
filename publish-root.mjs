import { cp, mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');
const target = path.resolve(process.argv[2] || '.');

const entries = await readdir(dist, { withFileTypes: true });
for (const entry of entries) {
  const source = path.join(dist, entry.name);
  const destination = path.join(target, entry.name);
  if (entry.isDirectory()) {
    await cp(source, destination, { recursive: true, force: true });
  } else {
    await cp(source, destination, { force: true });
  }
}

await mkdir(target, { recursive: true });
await writeFile(path.join(target, '.nojekyll'), '', 'utf8');
console.log(`GitHub Pages build published to ${target}`);
