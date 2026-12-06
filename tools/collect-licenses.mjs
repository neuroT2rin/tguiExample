import { access, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

/*
 * Packages that are bundled into the production IIFE (plus the Manrope font).
 * Keep this list in sync with the esbuild import graph when dependencies change.
 */
const packages = [
  '@floating-ui/core',
  '@floating-ui/dom',
  '@floating-ui/react-dom',
  '@floating-ui/utils',
  '@fontsource-variable/manrope',
  '@radix-ui/env-check',
  '@radix-ui/primitive',
  '@radix-ui/react-compose-refs',
  '@radix-ui/react-context',
  '@radix-ui/react-dialog',
  '@radix-ui/react-dismissable-layer',
  '@radix-ui/react-focus-guards',
  '@radix-ui/react-focus-scope',
  '@radix-ui/react-id',
  '@radix-ui/react-portal',
  '@radix-ui/react-presence',
  '@radix-ui/react-primitive',
  '@radix-ui/react-slot',
  '@radix-ui/react-use-callback-ref',
  '@radix-ui/react-use-controllable-state',
  '@radix-ui/react-use-effect-event',
  '@radix-ui/react-use-layout-effect',
  '@swc/helpers',
  '@telegram-apps/telegram-ui',
  '@xelene/vaul-with-scroll-fix',
  'detect-node-es',
  'get-nonce',
  'react',
  'react-dom',
  'react-remove-scroll',
  'react-remove-scroll-bar',
  'react-style-singleton',
  'scheduler',
  'tslib',
  'use-callback-ref',
  'use-sidecar',
];

const fallbackLicenses = {
  'react-remove-scroll-bar': `MIT License

Copyright (c) 2025 Anton Korzunov <thekashey@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`,
};

const root = process.cwd();
const pnpmStore = path.join(root, 'node_modules', '.pnpm');

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function getStoreDirs() {
  if (!(await exists(pnpmStore))) return [];
  const entries = await readdir(pnpmStore, { withFileTypes: true });
  return entries.filter((entry) => entry.isDirectory()).map((entry) => path.join(pnpmStore, entry.name));
}

async function findPackage(name, storeDirs) {
  const direct = path.join(root, 'node_modules', ...name.split('/'));
  if (await exists(path.join(direct, 'package.json'))) return direct;

  for (const storeDir of storeDirs) {
    const candidate = path.join(storeDir, 'node_modules', ...name.split('/'));
    if (await exists(path.join(candidate, 'package.json'))) return candidate;
  }

  return null;
}

async function readLicenseFiles(packageDir) {
  const entries = await readdir(packageDir, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && /^(LICENSE|LICENCE|COPYING|NOTICE)/i.test(entry.name))
    .sort((a, b) => a.name.localeCompare(b.name));

  const texts = [];
  for (const file of files) {
    const text = (await readFile(path.join(packageDir, file.name), 'utf8')).replace(/\r\n/g, '\n').trim();
    texts.push(`--- ${file.name} ---\n\n${text}`);
  }
  return texts.join('\n\n');
}

const storeDirs = await getStoreDirs();
const sections = [];

for (const name of packages.sort()) {
  const packageDir = await findPackage(name, storeDirs);
  if (!packageDir) {
    throw new Error(`Cannot find bundled package: ${name}`);
  }

  const pkg = JSON.parse(await readFile(path.join(packageDir, 'package.json'), 'utf8'));
  const licenseText = (await readLicenseFiles(packageDir)) || fallbackLicenses[name];

  if (!licenseText) {
    throw new Error(`No license text found for ${name}@${pkg.version}`);
  }

  sections.push(
    [
      '='.repeat(80),
      `PACKAGE: ${name}`,
      `VERSION: ${pkg.version}`,
      `LICENSE: ${pkg.license || 'see text below'}`,
      `NPM: https://www.npmjs.com/package/${name}`,
      '-'.repeat(80),
      licenseText,
    ].join('\n'),
  );
}

const output = `THIRD-PARTY NOTICES
===================

Project: tgui showcase (static showcase for @telegram-apps/telegram-ui)
Generated: ${new Date().toISOString().slice(0, 10)}

This file contains the copyright notices and license texts for the third-party
software bundled into the production JavaScript/CSS of this website, and for
the bundled Manrope font.

The original website code, copy and illustrations were created for this demo
project. They are not covered by the third-party licenses below.

Telegram is a trademark of Telegram Messenger Inc. This is an unofficial demo
project, not affiliated with or endorsed by Telegram Messenger Inc. The
@telegram-apps/telegram-ui package is a third-party open-source project.

Bundled packages
----------------
${packages.sort().join('\n')}

${sections.join('\n\n')}
`;

await writeFile(path.join(root, 'THIRD_PARTY_NOTICES.txt'), output, 'utf8');
console.log(`Wrote THIRD_PARTY_NOTICES.txt (${packages.length} packages)`);
