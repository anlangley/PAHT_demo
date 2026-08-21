const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const registry = JSON.parse(fs.readFileSync(path.join(root, 'config/feature-registry.json'), 'utf8'));

const portalLabels = {
  citizen: {
    label: 'Cổng người dân',
    key: 'citizen-portal',
    desc: 'Website tin tức đô thị và cổng phản ánh cộng đồng.',
    icon: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>'
  },
  officer: {
    label: 'Cổng cán bộ',
    key: 'officer-portal',
    desc: 'Case workspace xử lý phản ánh theo state và permission.',
    icon: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>'
  },
  admin: {
    label: 'Quản trị hệ thống',
    key: 'system-admin',
    desc: 'Quản trị nghiệp vụ, routing, SLA, RBAC, AI và vận hành.',
    icon: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21h-4v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1-2.8-2.8.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3v-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1 2.8-2.8.1.1a1.7 1.7 0 0 0 1.8.3 1.7 1.7 0 0 0 1-1.5V3h4v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1 2.8 2.8-.1.1a1.7 1.7 0 0 0-.3 1.8 1.7 1.7 0 0 0 1.5 1h.2v4h-.2a1.7 1.7 0 0 0-1.4 1z"/>'
  }
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function relFromTarget(target) {
  return Array(target.split('/').length - 1).fill('..').join('/');
}

function writeJson(relPath, data) {
  fs.writeFileSync(path.join(root, relPath), JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function html(feature) {
  const prefix = relFromTarget(feature.prototype);
  return `<!doctype html>
<html lang="vi">
<head>
  <!--
  DECISION RECORD
  - Source registry: config/feature-registry.json
  - Source spec: ${feature.spec}
  - UI layout: ${feature.layout}
  - Deprecated: ${feature.deprecated === true ? `yes, replacement ${feature.replacement}` : 'no'}
  - External dependency: none.
  -->
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${feature.title}</title>
  <link rel="stylesheet" href="${prefix}/shared/style.css">
  <link rel="stylesheet" href="${prefix}/shared/prototype-layout.css">
</head>
<body>
  <div class="app-shell">
    <aside class="sidebar" id="sidebar"></aside>
    <main class="content" data-feature-id="${feature.id}" data-page-layout="${feature.layout}">
      <div id="e2e-root"></div>
    </main>
  </div>
  <div id="e2e-toast" class="e2e-toast" role="status" aria-live="polite"></div>
  <div id="e2e-modal" class="e2e-modal" hidden></div>
  <div id="e2e-drawer" class="e2e-drawer" hidden></div>
  <script>window.ROOT_HREF='${prefix}/';window.ACTIVE_MODULE='${feature.module}';window.ACTIVE_ITEM_KEY='${feature.feature}';</script>
  <script src="${prefix}/shared/system-config.js"></script>
  <script src="${prefix}/shared/feature-registry.js"></script>
  <script src="${prefix}/shared/menu-config.js"></script>
  <script src="${prefix}/shared/menu.js"></script>
  <script src="${prefix}/shared/report-states.js"></script>
  <script src="${prefix}/shared/roles-permissions.js"></script>
  <script src="${prefix}/shared/report-domain.js"></script>
  <script src="${prefix}/shared/e2e-renderer.js"></script>
  <script src="mock-data.js"></script>
  <script src="script.js"></script>
  <script>renderSidebar();</script>
</body>
</html>
`;
}

function mockData(feature) {
  return `window.PAGE_FEATURE=${JSON.stringify(feature, null, 2)};\n`;
}

function script() {
  return `document.addEventListener("DOMContentLoaded", function () {
  window.renderE2EPage(window.PAGE_FEATURE);
});
`;
}

function menuConfig() {
  const modules = Object.keys(portalLabels).map((portal) => {
    const info = portalLabels[portal];
    const grouped = {};
    registry.features
      .filter((feature) => feature.portal === portal && feature.menu === true && feature.deprecated !== true)
      .forEach((feature) => {
        const group = feature.menuGroup || 'MAIN';
        grouped[group] = grouped[group] || [];
        grouped[group].push({ label: feature.title, key: feature.feature, available: true, requiredRoles: feature.requiredRoles });
      });
    const groups = Object.keys(grouped).map((group) => {
      if (portal === 'citizen' && group === 'MAIN') return grouped[group];
      return { label: group, key: group.toLowerCase().replace(/\s+/g, '-'), items: grouped[group] };
    }).flat();
    return {
      label: info.label,
      key: info.key,
      desc: info.desc,
      available: true,
      landing: true,
      color: '#105E96',
      icon: info.icon,
      groups
    };
  });
  return `/*
 * Generated from config/feature-registry.json.
 * Prototype dùng window.MENU_CONFIG qua modules/shared/menu.js.
 * Không inline menu trong HTML feature.
 */
window.MENU_CONFIG = {
  logo: {
    title: window.SYSTEM_CONFIG ? window.SYSTEM_CONFIG.SYSTEM_SHORT_NAME : "Phản ánh hiện trường",
    subtitle: "Tiếp nhận · Phân loại · Định tuyến",
    emblem: "logo.png",
    systemTitle: window.SYSTEM_CONFIG ? window.SYSTEM_CONFIG.SYSTEM_NAME : "Hệ thống hỗ trợ tiếp nhận, phân loại và định tuyến phản ánh của người dân"
  },
  modules: ${JSON.stringify(modules, null, 2)}
};
`;
}

function featureRegistryJs() {
  return `/*
 * Generated from config/feature-registry.json.
 * Browser-side route registry for prototype navigation and verification.
 */
window.FEATURE_REGISTRY = ${JSON.stringify(registry.features, null, 2)};
`;
}

function scopeJson() {
  return {
    features: registry.features.map((feature) => ({
      module: feature.module,
      feature: feature.feature,
      title: feature.title,
      pattern: feature.layout,
      spec: feature.spec,
      target: feature.prototype,
      route: feature.route,
      id: feature.id,
      menu: feature.menu === true,
      deprecated: feature.deprecated === true
    }))
  };
}

function writeFeature(feature) {
  const dir = path.join(root, feature.prototype);
  ensureDir(dir);
  fs.writeFileSync(path.join(dir, 'index.html'), html(feature), 'utf8');
  fs.writeFileSync(path.join(dir, 'mock-data.js'), mockData(feature), 'utf8');
  fs.writeFileSync(path.join(dir, 'script.js'), script(), 'utf8');
}

const only = process.argv[2];
const features = registry.features.filter((feature) => !only || feature.id === only || feature.prototype === only || `${feature.module}/${feature.feature}` === only);
features.forEach(writeFeature);
fs.writeFileSync(path.join(root, 'modules/shared/menu-config.js'), menuConfig(), 'utf8');
fs.writeFileSync(path.join(root, 'modules/shared/feature-registry.js'), featureRegistryJs(), 'utf8');
writeJson('scripts/prototype-full-scope.json', scopeJson());
console.log(`Generated ${features.length} registry-driven prototypes, registry bridge and menu config`);
