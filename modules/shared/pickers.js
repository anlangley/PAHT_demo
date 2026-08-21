// Shared pickers — dùng chung cho mọi module prototype.
// MonthPicker: hiển thị & chọn giá trị theo định dạng mm/yyyy (không phụ thuộc locale trình duyệt).
// API:
//   window.attachMonthPicker(inputEl[, 'mm/yyyy'])  → biến input thành MonthPicker
//   window.detachMonthPicker(inputEl)               → gỡ MonthPicker, trả input về bình thường
(function () {
  'use strict';

  var MONTH_LABELS = ['Th1', 'Th2', 'Th3', 'Th4', 'Th5', 'Th6', 'Th7', 'Th8', 'Th9', 'Th10', 'Th11', 'Th12'];
  var panel = null;        // panel nổi dùng chung
  var activeInput = null;  // input đang mở panel
  var viewYear = 0;        // năm đang hiển thị trong panel

  function pad2(n) { return String(n).padStart(2, '0'); }

  // 'mm/yyyy' → {m, y} | null
  function parse(val) {
    var m = /^(\d{1,2})\/(\d{4})$/.exec(String(val || '').trim());
    if (!m) return null;
    var mm = parseInt(m[1], 10), yy = parseInt(m[2], 10);
    if (mm < 1 || mm > 12) return null;
    return { m: mm, y: yy };
  }

  function buildPanel() {
    panel = document.createElement('div');
    panel.className = 'mp-panel';
    panel.innerHTML =
      '<div class="mp-head">' +
        '<button type="button" class="mp-nav" data-nav="-1">&#9664;</button>' +
        '<span class="mp-year"></span>' +
        '<button type="button" class="mp-nav" data-nav="1">&#9654;</button>' +
      '</div>' +
      '<div class="mp-grid"></div>';
    var grid = panel.querySelector('.mp-grid');
    MONTH_LABELS.forEach(function (lbl, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'mp-month';
      b.dataset.month = String(i + 1);
      b.textContent = lbl;
      grid.appendChild(b);
    });
    // Giữ focus của input khi tương tác panel
    panel.addEventListener('mousedown', function (e) { e.preventDefault(); });
    panel.addEventListener('click', onPanelClick);
    document.body.appendChild(panel);
  }

  function onPanelClick(e) {
    var nav = e.target.closest('.mp-nav');
    if (nav) { viewYear += parseInt(nav.dataset.nav, 10); renderPanel(); return; }
    var mb = e.target.closest('.mp-month');
    if (mb && activeInput) {
      activeInput.value = pad2(parseInt(mb.dataset.month, 10)) + '/' + viewYear;
      activeInput.dispatchEvent(new Event('change', { bubbles: true }));
      close();
    }
  }

  function renderPanel() {
    if (!panel) return;
    panel.querySelector('.mp-year').textContent = viewYear;
    var cur = parse(activeInput && activeInput.value);
    panel.querySelectorAll('.mp-month').forEach(function (b) {
      var sel = cur && cur.y === viewYear && cur.m === parseInt(b.dataset.month, 10);
      b.classList.toggle('selected', !!sel);
    });
  }

  function position() {
    if (!panel || !activeInput) return;
    var r = activeInput.getBoundingClientRect();
    panel.style.top = (window.scrollY + r.bottom + 4) + 'px';
    panel.style.left = (window.scrollX + r.left) + 'px';
  }

  function open(input) {
    if (!panel) buildPanel();
    activeInput = input;
    var cur = parse(input.value);
    viewYear = cur ? cur.y : new Date().getFullYear();
    renderPanel();
    panel.classList.add('open');
    position();
  }

  function close() {
    if (panel) panel.classList.remove('open');
    activeInput = null;
  }

  // Đóng khi click ra ngoài; giữ vị trí khi cuộn; đóng khi resize
  document.addEventListener('mousedown', function (e) {
    if (!activeInput || e.target === activeInput) return;
    if (panel && panel.contains(e.target)) return;
    close();
  });
  window.addEventListener('resize', function () { if (activeInput) close(); });
  window.addEventListener('scroll', function () { if (activeInput) position(); }, true);

  function onInputOpen(e) { open(e.currentTarget); }

  window.attachMonthPicker = function (input, initialValue) {
    if (!input) return;
    input.type = 'text';
    input.readOnly = true;
    input.setAttribute('autocomplete', 'off');
    input.placeholder = 'mm/yyyy';
    input.classList.add('mp-input');
    if (initialValue != null) input.value = initialValue;
    if (!input._mpHandler) {
      input._mpHandler = onInputOpen;
      input.addEventListener('focus', input._mpHandler);
      input.addEventListener('click', input._mpHandler);
    }
  };

  window.detachMonthPicker = function (input) {
    if (!input) return;
    if (input._mpHandler) {
      input.removeEventListener('focus', input._mpHandler);
      input.removeEventListener('click', input._mpHandler);
      input._mpHandler = null;
    }
    input.readOnly = false;
    input.classList.remove('mp-input');
    if (activeInput === input) close();
  };
})();
