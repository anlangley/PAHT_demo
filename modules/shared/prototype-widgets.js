window.PrototypeWidgets = (function () {
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[char];
    });
  }
  function statusClass(status) {
    if (/quá hạn|cần bổ sung|warning|need/i.test(status)) return "tag-warning";
    if (/lỗi|từ chối|error/i.test(status)) return "tag-error";
    return "tag-success";
  }
  function statusTag(status) {
    return '<span class="tag ' + statusClass(status) + '">' + esc(status) + "</span>";
  }
  function caseHeader(report) {
    return '<section class="case-header"><div><div class="breadcrumb">Mã phản ánh</div><h2>' +
      esc(report.reportCode) + "</h2><p>" + esc(report.description) +
      '</p></div><div class="case-status">' + statusTag(report.publicStatus || report.internalStatus) +
      "<span>" + esc(report.locationText) + "</span></div></section>";
  }
  function timeline(items) {
    return '<ol class="case-timeline">' + (items || []).map(function (item) {
      return "<li><strong>" + esc(item[0]) + "</strong><span>" + esc(item[1]) + "</span></li>";
    }).join("") + "</ol>";
  }
  function kpis(items) {
    return '<section class="stats-grid">' + items.map(function (item) {
      return '<div class="stat-card"><div class="stat-num">' + esc(item[1]) +
        '</div><div class="stat-label">' + esc(item[0]) + "</div></div>";
    }).join("") + "</section>";
  }
  function bars(items) {
    return '<div class="metric-bars">' + items.map(function (item) {
      return '<div class="metric-row"><span>' + esc(item[0]) + '</span><div class="metric-track"><i style="width:' +
        Number(item[1]) + '%"></i></div><b>' + Number(item[1]) + "%</b></div>";
    }).join("") + "</div>";
  }
  function readonlyGrid(items) {
    return '<div class="readonly-grid">' + items.map(function (item) {
      return '<div class="readonly-field"><div class="form-label">' + esc(item[0]) +
        '</div><div class="ro-value">' + esc(item[1]) + "</div></div>";
    }).join("") + "</div>";
  }
  function toast(title, message) {
    var toastEl = document.getElementById("toast");
    if (!toastEl) return;
    toastEl.querySelector(".toast-title").textContent = title;
    toastEl.querySelector(".toast-msg").textContent = message;
    toastEl.classList.add("show");
    setTimeout(function () { toastEl.classList.remove("show"); }, 3000);
  }
  function hero(title, description, actions) {
    return '<section class="modern-hero"><div><h2>' + esc(title) + "</h2><p>" + esc(description) +
      '</p></div><div class="modern-hero-actions">' + (actions || []).map(function (action) {
        return '<button class="' + esc(action.className || "btn-default") + '" type="button">' + esc(action.label) + "</button>";
      }).join("") + "</div></section>";
  }
  function stepper(steps, activeIndex) {
    return '<section class="modern-stepper">' + (steps || []).map(function (step, index) {
      return '<div class="modern-step' + (index === activeIndex ? " is-active" : "") + '"><strong>' +
        (index + 1) + ". " + esc(step[0]) + "</strong><p>" + esc(step[1]) + "</p></div>";
    }).join("") + "</section>";
  }
  function commandCards(cards) {
    return '<section class="modern-card-grid">' + (cards || []).map(function (card) {
      return '<article class="modern-card"><h3>' + esc(card[0]) + "</h3><p>" + esc(card[1]) + "</p></article>";
    }).join("") + "</section>";
  }
  function splitPanel(left, right) {
    return '<section class="modern-split"><div class="modern-card">' + left + '</div><div class="modern-card">' + right + "</div></section>";
  }
  return {
    esc: esc,
    statusTag: statusTag,
    caseHeader: caseHeader,
    timeline: timeline,
    kpis: kpis,
    bars: bars,
    readonlyGrid: readonlyGrid,
    toast: toast,
    hero: hero,
    stepper: stepper,
    commandCards: commandCards,
    splitPanel: splitPanel
  };
})();
