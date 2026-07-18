const fs = require('fs');
const path = require('path');

const htmlFiles = fs.readdirSync('.').filter(file => file.endsWith('.html'));
const errors = [];
const warnings = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map(match => match[1]));

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (/^(https?:|mailto:|tel:)/.test(url)) continue;

    if (url.startsWith('#')) {
      if (!ids.has(url.slice(1))) errors.push(`${file}: missing anchor ${url}`);
      continue;
    }

    const [target, anchor] = url.split('#');
    if (target && !fs.existsSync(path.resolve(path.dirname(file), target.split('?')[0]))) {
      errors.push(`${file}: missing local target ${url}`);
    }
    if (target === 'index.html' && anchor) {
      const index = fs.readFileSync('index.html', 'utf8');
      const scriptAddsAnchor = anchor === 'service-areas' && index.includes('home-area');
      if (!index.includes(`id="${anchor}"`) && !scriptAddsAnchor) errors.push(`${file}: missing homepage anchor #${anchor}`);
    }
  }

  if (!html.includes('<meta name="viewport"')) warnings.push(`${file}: missing viewport metadata`);
  if (!html.includes('<meta name="description"')) warnings.push(`${file}: missing description metadata`);
}

const css = fs.readFileSync('styles.css', 'utf8');
const openBraces = (css.match(/{/g) || []).length;
const closeBraces = (css.match(/}/g) || []).length;
if (openBraces !== closeBraces) errors.push(`styles.css: ${openBraces} opening and ${closeBraces} closing braces`);
for (const breakpoint of ['1050px', '780px', '520px']) {
  if (!css.includes(`max-width:${breakpoint}`)) errors.push(`styles.css: missing ${breakpoint} breakpoint`);
}

console.log(`Checked ${htmlFiles.length} HTML files.`);
console.log(errors.length ? `ERRORS\n${errors.join('\n')}` : 'No broken local links, assets, anchors, or CSS braces.');
if (warnings.length) console.log(`WARNINGS\n${warnings.join('\n')}`);
process.exitCode = errors.length ? 1 : 0;
