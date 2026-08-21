const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const replacements = [
  [/Phản ánh hiện trường/g, 'Phản ánh hiện trường'],
  [/PHẢN ÁNH HIỆN TRƯỜNG/g, 'PHẢN ÁNH HIỆN TRƯỜNG'],
  [/civicReport/g, 'civicReport'],
  [/civic/gi, 'civic'],
  [/bca\.sidebarWidth/g, 'report.sidebarWidth'],
  [/bca\.sidebarCollapsed/g, 'report.sidebarCollapsed'],
  [/Biểu trưng hệ thống/g, 'Biểu trưng hệ thống']
];

const roots = ['README.md', 'docs', 'modules', 'scripts', 'config', 'plans'];
const allowed = new Set(['.html', '.css', '.js', '.json', '.md', '.txt']);

function walk(current, files) {
  if (!fs.existsSync(current)) return;
  const stat = fs.statSync(current);
  if (stat.isDirectory()) {
    for (const entry of fs.readdirSync(current)) walk(path.join(current, entry), files);
    return;
  }
  if (allowed.has(path.extname(current))) files.push(current);
}

const files = [];
for (const entry of roots) walk(path.join(root, entry), files);

let changed = 0;
for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  const before = content;
  for (const [pattern, replacement] of replacements) content = content.replace(pattern, replacement);
  if (content !== before) {
    fs.writeFileSync(file, content, 'utf8');
    changed += 1;
  }
}

console.log(`Normalized branding in ${changed} files`);
