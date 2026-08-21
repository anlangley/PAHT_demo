const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const registry = JSON.parse(fs.readFileSync(path.join(root, 'config/feature-registry.json'), 'utf8')).features;
let failures = 0;

const finalStates = [
  'DRAFT',
  'SUBMITTED',
  'RECEIVED',
  'AI_ANALYZED',
  'PENDING_VERIFICATION',
  'VERIFIED',
  'ROUTED',
  'ASSIGNED',
  'IN_PROGRESS',
  'WAITING_FOR_CITIZEN',
  'TRANSFER_PENDING',
  'RESOLVED',
  'CLOSED',
  'REJECTED',
  'CANCELLED'
];

const deprecatedStates = [
  'PENDING_AI_CONFIRM',
  'NEED_INFO',
  'NEED_MORE_INFORMATION',
  'TRANSFERRED',
  'DONE',
  'COMPLETED'
];

function fail(message) {
  failures += 1;
  console.error(`FAIL ${message}`);
}

function pass(message) {
  console.log(`PASS ${message}`);
}

function exists(relPath) {
  return fs.existsSync(path.join(root, relPath));
}

function read(relPath) {
  return fs.readFileSync(path.join(root, relPath), 'utf8');
}

function assert(condition, message) {
  if (!condition) fail(message);
}

function uniqueBy(field) {
  const seen = new Set();
  for (const feature of registry) {
    const value = feature[field];
    if (seen.has(value)) fail(`duplicate registry ${field}: ${value}`);
    seen.add(value);
  }
}

function menuKeys(node, out) {
  if (node.items) {
    node.items.forEach((child) => menuKeys(child, out));
  } else {
    out.push(node.key);
  }
}

uniqueBy('id');
uniqueBy('route');
uniqueBy('prototype');

assert(registry.length >= 40, 'registry covers canonical plus compatibility features');

const menuText = read('modules/shared/menu-config.js');
const oldBrandPattern = new RegExp([['Trống', ' Đồng AI'].join(''), ['TRỐNG', ' ĐỒNG AI'].join('')].join('|'));
assert(!oldBrandPattern.test(menuText), 'menu has normalized branding');
const registryBridge = read('modules/shared/feature-registry.js');
assert(registryBridge.includes('window.FEATURE_REGISTRY'), 'browser feature registry exists');

const stateText = read('modules/shared/report-states.js');
for (const state of finalStates) assert(stateText.includes(`${state}: "${state}"`), `state source defines ${state}`);
assert(stateText.includes('function getPublicReportStatus'), 'state source defines getPublicReportStatus');
for (const state of deprecatedStates) assert(!stateText.includes(state), `state source has no deprecated ${state}`);

const roleText = read('modules/shared/roles-permissions.js');
for (const role of ['OFFICER', 'AGENCY_MANAGER', 'SUPERVISOR', 'SYSTEM_ADMIN']) {
  assert(roleText.includes(role), `role source defines ${role}`);
}

const domainText = read('modules/shared/report-domain.js');
for (const entity of ['citizens', 'users', 'officers', 'organizations', 'categories', 'reports', 'aiInferences', 'routingRules', 'routingDecisions', 'assignments', 'slaInstances', 'supplementRequests', 'transferRequests', 'timelineEvents', 'publicUpdates', 'notifications', 'auditEvents']) {
  assert(domainText.includes(`${entity}:`), `domain store defines ${entity}`);
}
assert(domainText.includes('PAH-2026-001234'), 'domain uses shared report id');
for (const state of deprecatedStates) assert(!domainText.includes(state), `domain has no deprecated state ${state}`);

const menuConfig = menuText.match(/modules: ([\s\S]*?)\n};/);
assert(Boolean(menuConfig), 'menu config can be inspected');

for (const feature of registry) {
  const htmlPath = `${feature.prototype}/index.html`;
  const mockPath = `${feature.prototype}/mock-data.js`;
  const scriptPath = `${feature.prototype}/script.js`;
  assert(exists(htmlPath), `${htmlPath} exists`);
  assert(exists(mockPath), `${mockPath} exists`);
  assert(exists(scriptPath), `${scriptPath} exists`);
  assert(exists(feature.spec), `${feature.spec} exists`);
  if (!exists(htmlPath)) continue;
  const html = read(htmlPath);
  const mock = exists(mockPath) ? read(mockPath) : '';
  const script = exists(scriptPath) ? read(scriptPath) : '';
  const spec = exists(feature.spec) ? read(feature.spec) : '';

  assert(html.includes('DECISION RECORD'), `${htmlPath} has decision record`);
  assert(html.includes(`data-feature-id="${feature.id}"`), `${htmlPath} has feature id`);
  assert(html.includes(`data-page-layout="${feature.layout}"`), `${htmlPath} has layout`);
  for (const importName of ['system-config.js', 'feature-registry.js', 'menu-config.js', 'menu.js', 'report-states.js', 'roles-permissions.js', 'report-domain.js', 'e2e-renderer.js']) {
    assert(html.includes(importName), `${htmlPath} imports ${importName}`);
  }
  assert(mock.includes('window.PAGE_FEATURE'), `${mockPath} exposes PAGE_FEATURE`);
  assert(mock.includes(`"id": "${feature.id}"`), `${mockPath} matches registry id`);
  assert(script.includes('renderE2EPage'), `${scriptPath} renders E2E page`);
  assert(!new RegExp(['al', 'ert\\s*\\('].join('')).test(html + mock + script), `${feature.prototype} does not use browser alert`);
  assert(!oldBrandPattern.test(html + mock + script + spec), `${feature.prototype} and spec have normalized branding`);
  assert(spec.includes('## 1. Mục tiêu'), `${feature.spec} has 8-section spec`);
  assert(spec.includes('## 8. Acceptance criteria'), `${feature.spec} has acceptance criteria`);

  if (feature.portal === 'citizen' && feature.deprecated !== true) {
    assert(!/confidence|routing rule|department scoring|audit log|AI_INFERENCE|SLA nội bộ/i.test(html + mock + script), `${feature.id} hides internal AI/routing/SLA/audit from Citizen`);
  }
}

for (const feature of registry.filter((item) => item.menu === true && item.deprecated !== true)) {
  assert(menuText.includes(`"key": "${feature.feature}"`), `menu contains ${feature.id}`);
}
for (const feature of registry.filter((item) => item.deprecated === true)) {
  assert(!new RegExp(`"key":\\s*"${feature.feature.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(menuText), `menu excludes deprecated ${feature.id}`);
}

const citizenMenuOrder = ['trang-chu', 'tin-tuc', 'phan-anh-cong-dong', 'ban-do', 'huong-dan', 'gui-phan-anh', 'thong-bao', 'ho-so-ca-nhan'];
for (const key of citizenMenuOrder) assert(menuText.includes(`"key": "${key}"`), `citizen menu contains ${key}`);
for (const hiddenCitizenKey of ['ai-phan-tich', 'chon-vi-tri', 'gui-thanh-cong']) {
  assert(!menuText.includes(`"key": "${hiddenCitizenKey}"`), `citizen menu hides ${hiddenCitizenKey}`);
}

const renderer = read('modules/shared/e2e-renderer.js');
for (const keyword of ['Search', 'Filter', 'Sort', 'Columns', 'Bulk action', 'data-sort-state="none"', 'e2e-pagination', 'e2e-loading']) {
  assert(renderer.includes(keyword), `renderer table standard includes ${keyword}`);
}
for (const workflow of ['SUBMITTED', 'RECEIVED', 'AI_ANALYZED', 'PENDING_VERIFICATION', 'VERIFIED', 'ROUTED', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED']) {
  assert(stateText.includes(workflow) && domainText.includes(workflow), `workflow check includes ${workflow}`);
}
assert(renderer.includes('getPublicReportStatus'), 'Citizen public status uses mapper');
assert(renderer.includes('caseWorkspace'), 'Officer case workspace exists');
assert(renderer.includes('AI nội bộ'), 'AI is internal officer/admin support');

if (failures) {
  console.error(`E2E refactor verification failed: ${failures}`);
  process.exit(1);
}

pass(`e2e registry/static/workflow verification (${registry.length} features)`);
