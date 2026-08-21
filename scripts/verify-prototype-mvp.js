const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const scope = JSON.parse(fs.readFileSync(path.join(root, 'scripts/prototype-full-scope.json'), 'utf8'));
const pageDesigns = JSON.parse(fs.readFileSync(path.join(root, 'scripts/prototype-page-designs.json'), 'utf8')).pages;
let failures = 0;

function fail(message) {
  failures += 1;
  console.error(`FAIL ${message}`);
}

function pass(message) {
  console.log(`PASS ${message}`);
}

function exists(rel) {
  return fs.existsSync(path.join(root, rel));
}

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}

function prefixFor(target) {
  return Array(target.split('/').length - 1).fill('..').join('/');
}

function slug(item) {
  return `${item.module}/${item.feature}`;
}

function assertIncludes(file, content, snippet) {
  if (!content.includes(snippet)) fail(`${file} contains ${snippet}`);
}

function layoutExpectations(layout) {
  if (layout.startsWith('auth') || layout === 'officer-login') return ['modern-split', 'id="formHost"', 'id="actionBar"'];
  if (layout === 'citizen-landing') return ['modern-card-grid', 'id="modernStepper"', 'id="kpiHost"'];
  if (layout === 'citizen-wizard') return ['id="modernStepper"', 'id="caseHeader"', 'id="formHost"'];
  if (layout === 'citizen-location') return ['modern-map', 'id="mapHost"', 'id="formHost"'];
  if (layout === 'citizen-transparency') return ['ops-grid', 'id="metricBars"', 'id="tableHost"'];
  if (layout === 'citizen-receipt') return ['modern-receipt-code', 'id="receiptCode"', 'id="modernStepper"'];
  if (layout === 'citizen-list') return ['id="filterHost"', 'id="tableHost"', 'id="timelineHost"'];
  if (layout === 'citizen-lookup') return ['id="formHost"', 'id="tableHost"', 'Kết quả công khai'];
  if (layout === 'citizen-detail') return ['id="caseHeader"', 'id="modernStepper"', 'id="timelineHost"'];
  if (layout === 'profile-form') return ['id="formHost"', 'id="detailGrid"', 'Riêng tư và audit'];
  if (layout === 'officer-taskboard') return ['workbench-shell', 'modern-board', 'id="boardHost"'];
  if (layout.startsWith('officer-')) return ['workbench-shell', 'id="tableHost"', 'Detail drawer'];
  if (layout === 'admin-console') return ['modern-command', 'ops-grid', 'id="kpiHost"'];
  if (layout === 'admin-permissions') return ['modern-command', 'modern-permission-grid', 'id="permissionHost"'];
  if (layout.startsWith('admin-')) return ['modern-command', 'ops-grid', 'id="metricBars"'];
  return ['modern-card-grid'];
}

for (const item of scope.features) {
  const key = slug(item);
  const design = pageDesigns[key];
  if (!design) {
    fail(`page design exists for ${key}`);
    continue;
  }

  for (const file of ['index.html', 'script.js', 'mock-data.js']) {
    const rel = `${item.target}/${file}`;
    if (!exists(rel)) fail(`${rel} exists`);
  }

  const htmlPath = `${item.target}/index.html`;
  if (!exists(htmlPath)) continue;
  const html = read(htmlPath);
  const mockPath = `${item.target}/mock-data.js`;
  const scriptPath = `${item.target}/script.js`;
  const mock = exists(mockPath) ? read(mockPath) : '';
  const script = exists(scriptPath) ? read(scriptPath) : '';
  const prefix = prefixFor(item.target);

  const required = [
    'DECISION RECORD',
    `${prefix}/shared/style.css`,
    `${prefix}/shared/prototype-layout.css`,
    `${prefix}/shared/menu-config.js`,
    `${prefix}/shared/menu.js`,
    `${prefix}/shared/report-domain.js`,
    `${prefix}/shared/prototype-widgets.js`,
    'renderSidebar();',
    `ACTIVE_MODULE='${item.module}'`,
    `ACTIVE_ITEM_KEY='${item.feature}'`,
    `data-page-layout="${design.layout}"`,
    'id="modernHero"'
  ];

  for (const snippet of required) assertIncludes(htmlPath, html, snippet);
  for (const snippet of layoutExpectations(design.layout)) assertIncludes(htmlPath, html, snippet);

  assertIncludes(mockPath, mock, 'window.PAGE_CONFIG');
  assertIncludes(mockPath, mock, 'window.PAGE_DESIGN');
  assertIncludes(mockPath, mock, `"layout": "${design.layout}"`);
  assertIncludes(scriptPath, script, 'renderHero()');
  assertIncludes(scriptPath, script, 'bindActions()');
  assertIncludes(scriptPath, script, 'data-required="true"');

  if (/https?:\/\//i.test(html)) fail(`${htmlPath} has no network URLs`);
  if (/MENU_CONFIG\s*=/.test(html)) fail(`${htmlPath} does not inline MENU_CONFIG`);
  if (/\bBCA\b|business-document-bca|Bộ Công an/i.test(html)) fail(`${htmlPath} has BCA strong term`);
}

const menu = read('modules/shared/menu-config.js');
for (const item of scope.features) {
  const leafKey = item.feature;
  const pattern = new RegExp(`key:\\s*"${leafKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[\\s\\S]*?available:\\s*true`);
  if (!pattern.test(menu)) fail(`menu enables ${item.module}/${item.feature}`);
}

const designCount = Object.keys(pageDesigns).length;
if (designCount !== scope.features.length) fail(`page design count ${designCount} equals feature count ${scope.features.length}`);

if (failures) {
  console.error(`Prototype verification failed: ${failures}`);
  process.exit(1);
}

pass(`prototype page-specific static verification (${scope.features.length} features)`);
