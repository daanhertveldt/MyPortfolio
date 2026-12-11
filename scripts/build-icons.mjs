// Bundles every skill icon from src/data/skills.js into src/data/skill-icons.json,
// so the site never depends on an external icon API at runtime.
// Usage: npm run icons
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { getIconData, iconToSVG, replaceIDs } from '@iconify/utils';
import { skillCategories } from '../src/data/skills.js';

const require = createRequire(import.meta.url);
const sets = {};
const loadSet = (prefix) => {
  if (!sets[prefix]) {
    const path = require.resolve(`@iconify-json/${prefix}/icons.json`);
    sets[prefix] = JSON.parse(readFileSync(path, 'utf8'));
  }
  return sets[prefix];
};

const out = {};
let missing = 0;
for (const { skills } of skillCategories) {
  for (const { name, icon } of skills) {
    const [prefix, iconName] = icon.split(':');
    let data;
    try {
      data = getIconData(loadSet(prefix), iconName);
    } catch {
      data = null;
    }
    if (!data) {
      console.error(`Missing icon "${icon}" for skill "${name}". Install @iconify-json/${prefix} or pick another name.`);
      missing++;
      continue;
    }
    const svg = iconToSVG(data);
    out[icon] = { viewBox: svg.attributes.viewBox, body: replaceIDs(svg.body, icon.replace(':', '-') + '-') };
  }
}

writeFileSync(new URL('../src/data/skill-icons.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log(`Wrote ${Object.keys(out).length} icons to src/data/skill-icons.json`);
if (missing) process.exit(1);
