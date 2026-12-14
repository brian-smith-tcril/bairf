// Turns the ```diff example blocks of a slot README into type-checkable modules.
// usage: node extract-examples.mjs <outDir> <name>=<readme path> [...]
// Each block becomes <outDir>/<name>.<n>.tsx: ' ' and '+' lines kept, '-' lines dropped.
// Edits made to the example text, and nothing else:
//   - "./src" import path -> "@src/index" (the module lives under src/, not beside it)
//   - ", ..." removed from import lists
//   - the first "// ..." (SiteConfig fields) replaced by the required fields of site.config.dev.tsx
//   - the style import dropped (context line, not part of the example)
//   - a catalogApp import added when the block has none, and "export default siteConfig" appended
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [outDir, ...pairs] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });

const REQUIRED = [
  "  siteId: 'catalog-dev',",
  "  siteName: 'Catalog Dev',",
  "  baseUrl: 'http://apps.local.openedx.io:1998',",
  "  lmsBaseUrl: 'http://local.openedx.io:8000',",
  "  cmsBaseUrl: 'http://studio.local.openedx.io:8001',",
  "  loginUrl: 'http://local.openedx.io:8000/login',",
  "  logoutUrl: 'http://local.openedx.io:8000/logout',",
  '  environment: EnvironmentTypes.DEVELOPMENT,',
];

for (const pair of pairs) {
  const eq = pair.indexOf('=');
  const name = pair.slice(0, eq);
  const text = readFileSync(pair.slice(eq + 1), 'utf8');
  const blocks = [...text.matchAll(/```diff\n([\s\S]*?)```/g)].map((m) => m[1]);
  blocks.forEach((block, i) => {
    let filledConfig = false;
    const lines = [];
    for (const raw of block.split('\n')) {
      if (raw.startsWith('-')) { continue; }
      let line = raw.startsWith('+') || raw.startsWith(' ') ? raw.slice(1) : raw;
      if (line.includes("'@openedx/frontend-base/shell/style'")) { continue; }
      line = line.replace(', ... }', ' }').replace("from './src'", "from '@src/index'");
      if (!filledConfig && line.trim() === '// ...') {
        lines.push(...REQUIRED);
        filledConfig = true;
        continue;
      }
      lines.push(line);
    }
    let out = lines.join('\n');
    if (!/import \{[^}]*catalogApp/.test(out)) {
      out = `import { catalogApp } from '@src/index';\n${out}`;
    }
    out += '\nexport default siteConfig;\n';
    const file = join(outDir, `${name}.${i + 1}.tsx`);
    writeFileSync(file, out);
    console.log(file);
  });
}
