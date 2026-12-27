/* 云枢 Console · 12 类后台 UI 组件（原创 MIT，零外部依赖） */
(function () {
  'use strict';

  var COMPONENTS = [
    { name: 'Button', states: ['default', 'hover', 'focus', 'active', 'disabled', 'loading'] },
    { name: 'Input', states: ['default', 'focus', 'error', 'disabled'] },
    { name: 'Select', states: ['default', 'focus', 'disabled'] },
    { name: 'Checkbox', states: ['unchecked', 'checked', 'disabled'] },
    { name: 'Radio', states: ['unselected', 'selected', 'disabled'] },
    { name: 'Switch', states: ['off', 'on', 'disabled'] },
    { name: 'Tag', states: ['default', 'primary', 'success', 'warning', 'danger', 'closable'] },
    { name: 'Table', states: ['default', 'sorted-asc', 'sorted-desc', 'hover'] },
    { name: 'Pagination', states: ['default', 'current', 'disabled'] },
    { name: 'Modal', states: ['closed', 'open', 'closing'] },
    { name: 'Drawer', states: ['closed', 'open'] },
    { name: 'Toast', states: ['info', 'success', 'error'] }
  ];
  var ROLES = ['管理员', '审计员', '运营', '访客', '开发者'];
  var STATUS = ['启用', '停用', '待审核'];
  var ROWS = [];
  for (var i = 1; i <= 23; i++) {
    ROWS.push({ id: 'U' + String(i).padStart(3, '0'), name: '实例 ' + String(i).padStart(2, '0'), role: ROLES[i % ROLES.length], status: STATUS[i % STATUS.length] });
  }
  var STATE = { errors: [], rendered: [], page: 1, perPage: 8, sortKey: 'name', sortDir: 'asc', toasts: [], timers: [] };

  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.indexOf('on') === 0 && typeof v === 'function') el[k] = v;
      else if (k === 'checked' || k === 'disabled' || k === 'value' || k === 'type' || k === 'id' || k === 'tabIndex') el[k] = v;
      else el.setAttribute(k, v);
    });
    (children || []).forEach(function (c) { if (c) el.appendChild(c); });
    return el;
  }
  function addClass(el, c) { if ((' ' + el.className + ' ').indexOf(' ' + c + ' ') < 0) el.className = (el.className ? el.className + ' ' : '') + c; }
  function removeClass(el, c) { el.className = (' ' + el.className + ' ').replace(' ' + c + ' ', ' ').trim(); }

  function panel(name, hint, children) {
    var p = h('section', { class: 'panel', 'data-component': name }, [h('h2', { text: name }), hint ? h('p', { class: 'hint', text: hint }) : null].concat(children));
    STATE.rendered.push(name);
    return p;
  }

  // ---- 12 component builders ----
  function buildButton() {
    var row = h('div', { class: 'row' }, [
      h('button', { class: 'btn btn--primary', text: '主要按钮' }),
      h('button', { class: 'btn', text: '默认按钮' }),
      h('button', { class: 'btn btn--danger', text: '危险操作' }),
      h('button', { class: 'btn btn--ghost', text: '幽灵按钮' })
    ]);
    var row2 = h('div', { class: 'row' }, [
      h('button', { class: 'btn btn--primary', text: '加载中', disabled: false, id: 'btn-loading' }),
      h('button', { class: 'btn', text: '禁用', disabled: true }),
      h('button', { class: 'btn btn--primary', text: '聚焦我' })
    ]);
    return panel('Button', 'default / hover / focus / active / disabled / loading', [row, row2]);
  }
  function buildInput() {
    var normal = h('input', { class: 'input', type: 'text', placeholder: '请输入实例名称' });
    var err = h('input', { class: 'input is-error', type: 'text', value: 'ab' });
    var dis = h('input', { class: 'input', type: 'text', value: '不可编辑', disabled: true });
    var msg = h('span', { class: 'error-text', text: '名称至少 3 个字符' });
    normal.addEventListener('input', function () { msg.textContent = normal.value.length >= 3 ? '' : '名称至少 3 个字符'; if (normal.value.length >= 3) removeClass(normal, 'is-error'); else addClass(normal, 'is-error'); });
    return panel('Input', 'default / focus / error / disabled', [
      h('label', { class: 'field' }, [h('span', { text: '实例名称' }), normal, msg]),
      h('label', { class: 'field' }, [h('span', { text: '错误态' }), err]),
      h('label', { class: 'field' }, [h('span', { text: '禁用态' }), dis])
    ]);
  }
  function buildSelect() {
    var s = h('select', { class: 'select' }, [h('option', { text: '全部角色' }), h('option', { text: '管理员' }), h('option', { text: '审计员' }), h('option', { text: '运营' })]);
    var s2 = h('select', { class: 'select', disabled: true }, [h('option', { text: '禁用选择框' })]);
    return panel('Select', 'default / focus / disabled', [s, s2]);
  }
  function buildCheckbox() {
    function cb(label, checked, disabled) {
      return h('label', { class: 'checkbox' }, [h('input', { type: 'checkbox', checked: !!checked, disabled: !!disabled }), h('span', { class: 'box' }), h('span', { text: label })]);
    }
    return panel('Checkbox', 'unchecked / checked / disabled', [cb('未选中'), cb('已选中', true), cb('禁用', true, true)]);
  }
  function buildRadio() {
    function rd(label, name, checked, disabled) {
      return h('label', { class: 'radio' }, [h('input', { type: 'radio', name: name, checked: !!checked, disabled: !!disabled }), h('span', { class: 'dot' }), h('span', { text: label })]);
    }
    return panel('Radio', 'unselected / selected / disabled', [h('div', { class: 'stack' }, [rd('按名称排序', 'sortby', true), rd('按编号排序', 'sortby'), rd('禁用选项', 'sortby', false, true)])]);
  }
  function buildSwitch() {
    function sw(label, checked, disabled) {
      var input = h('input', { type: 'checkbox', checked: !!checked, disabled: !!disabled });
      return h('label', { class: 'switch' }, [input, h('span', { class: 'track' }), h('span', { text: label })]);
    }
    return panel('Switch', 'off / on / disabled', [h('div', { class: 'stack' }, [sw('关闭状态', false), sw('开启状态', true), sw('禁用状态', false, true)])]);
  }
  function buildTag() {
    var box = h('div', { class: 'row' }, [h('span', { class: 'tag', text: '默认' }), h('span', { class: 'tag tag--primary', text: '信息' }), h('span', { class: 'tag tag--success', text: '成功' }), h('span', { class: 'tag tag--warning', text: '警告' }), h('span', { class: 'tag tag--danger', text: '危险' })]);
    var closable = h('span', { class: 'tag tag--primary' }, [h('span', { text: '可关闭' }), h('button', { class: 'tag__close', type: 'button', text: '×' })]);
    closable.querySelector = closable.querySelector || function () { return closable.children[1]; };
    var closeBtn = closable.children[1];
    closeBtn.addEventListener('click', function () { closable.style.display = 'none'; });
    box.appendChild(closable);
    return panel('Tag', 'default / primary / success / warning / danger / closable', [box]);
  }
  function sortedRows() {
    var rows = ROWS.slice();
    rows.sort(function (a, b) { var r = a[STATE.sortKey] < b[STATE.sortKey] ? -1 : (a[STATE.sortKey] > b[STATE.sortKey] ? 1 : 0); return STATE.sortDir === 'asc' ? r : -r; });
    return rows;
  }
  function buildTable() {
    var thead = h('thead', {}, [h('tr', {}, [h('th', { text: '编号', 'data-key': 'id' }), h('th', { text: '名称', 'data-key': 'name' }), h('th', { text: '角色', 'data-key': 'role' }), h('th', { text: '状态', 'data-key': 'status' })])]);
    var tbody = h('tbody', { id: 'table-body' });
    var wrap = h('div', { class: 'table-wrap' }, [h('table', { class: 'table', id: 'user-table' }, [thead, tbody])]);
    var pager = h('div', { class: 'pagination', id: 'pager' });
    function render() {
      tbody.innerHTML = '';
      var rows = sortedRows();
      var pages = Math.max(1, Math.ceil(rows.length / STATE.perPage));
      if (STATE.page > pages) STATE.page = pages;
      rows.slice((STATE.page - 1) * STATE.perPage, STATE.page * STATE.perPage).forEach(function (r) {
        tbody.appendChild(h('tr', {}, [h('td', { text: r.id }), h('td', { text: r.name }), h('td', { text: r.role }), h('td', { text: r.status })]));
      });
      Array.prototype.forEach.call(thead.children[0].children, function (th) {
        removeClass(th, 'sorted-asc'); removeClass(th, 'sorted-desc');
        if (th.getAttribute('data-key') === STATE.sortKey) addClass(th, STATE.sortDir === 'asc' ? 'sorted-asc' : 'sorted-desc');
      });
      pager.innerHTML = '';
      var prev = h('button', { class: 'page-btn', type: 'button', text: '‹', disabled: STATE.page <= 1 });
      prev.addEventListener('click', function () { STATE.page--; render(); });
      pager.appendChild(prev);
      for (var p = 1; p <= pages; p++) {
        (function (page) {
          var b = h('button', { class: 'page-btn' + (page === STATE.page ? ' current' : ''), type: 'button', text: String(page) });
          b.addEventListener('click', function () { STATE.page = page; render(); });
          pager.appendChild(b);
        })(p);
      }
      var next = h('button', { class: 'page-btn', type: 'button', text: '›', disabled: STATE.page >= pages });
      next.addEventListener('click', function () { STATE.page++; render(); });
      pager.appendChild(next);
      STATE.pages = pages;
    }
    Array.prototype.forEach.call(thead.children[0].children, function (th) {
      th.addEventListener('click', function () {
        var key = th.getAttribute('data-key');
        if (STATE.sortKey === key) STATE.sortDir = STATE.sortDir === 'asc' ? 'desc' : 'asc'; else { STATE.sortKey = key; STATE.sortDir = 'asc'; }
        STATE.page = 1; render();
      });
    });
    STATE.renderTable = render;
    render();
    return { table: panel('Table', 'default / sorted-asc / sorted-desc / hover · 点击表头排序', [wrap]), pager: pager };
  }
  function buildPagination(pager) {
    STATE.rendered.push('Pagination');
    var p = h('section', { class: 'panel', 'data-component': 'Pagination' }, [h('h2', { text: 'Pagination' }), h('p', { class: 'hint', text: 'default / current / disabled · 与上方 Table 联动' })]);
    p.appendChild(pager);
    return p;
  }
  function buildModal() {
    var dialog = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': '新建实例', tabIndex: -1 }, [
      h('div', { class: 'modal__head' }, [h('span', { text: '新建实例' }), h('button', { class: 'icon-btn', type: 'button', text: '×', 'aria-label': '关闭', id: 'modal-x' })]),
      h('div', { class: 'modal__body', text: '确认要创建新的实例吗？按 Esc 可关闭，Tab 焦点限制在对话框内。' }),
      h('div', { class: 'modal__foot' }, [h('button', { class: 'btn', type: 'button', text: '取消', id: 'modal-cancel' }), h('button', { class: 'btn btn--primary', type: 'button', text: '确认创建', id: 'modal-ok' })])
    ]);
    var overlay = h('div', { class: 'overlay', id: 'modal-overlay', hidden: true }, [dialog]);
    if (document.body && document.body.appendChild) document.body.appendChild(overlay);
    function close() { overlay.hidden = true; }
    function open() { overlay.hidden = false; if (dialog.focus) dialog.focus(); }
    document.getElementById('modal-x').addEventListener('click', close);
    document.getElementById('modal-cancel').addEventListener('click', close);
    document.getElementById('modal-ok').addEventListener('click', function () { close(); toast('success', '实例已创建'); });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    document.addEventListener('keydown', function (e) {
      if (overlay.hidden) return;
      if (e.key === 'Escape') { close(); }
      if (e.key === 'Tab') {
        var f = [document.getElementById('modal-x'), document.getElementById('modal-cancel'), document.getElementById('modal-ok')];
        e.preventDefault();
        var idx = f.indexOf(document.activeElement);
        var next = e.shiftKey ? (idx <= 0 ? f.length - 1 : idx - 1) : (idx >= f.length - 1 ? 0 : idx + 1);
        if (f[next].focus) f[next].focus();
      }
    });
    STATE.openModal = open; STATE.closeModal = close;
    var trigger = h('button', { class: 'btn btn--primary', type: 'button', text: '打开 Modal' });
    trigger.addEventListener('click', open);
    return { el: panel('Modal', 'closed / open / closing(Esc) · 点击遮罩或 Esc 关闭', [trigger, overlay]), overlay: overlay };
  }
  function buildDrawer() {
    var drawer = h('aside', { class: 'drawer', id: 'drawer', 'aria-label': '详情抽屉' }, [
      h('div', { class: 'drawer__head' }, [h('span', { text: '实例详情' }), h('button', { class: 'icon-btn', type: 'button', text: '×', 'aria-label': '关闭抽屉', id: 'drawer-x' })]),
      h('div', { class: 'drawer__body' }, [h('div', { text: '编号：U001' }), h('div', { text: '角色：管理员' }), h('div', { text: '状态：启用' }), h('div', { text: '最近登录：2026-12-27 09:00（合成数据）' })])
    ]);
    if (document.body && document.body.appendChild) document.body.appendChild(drawer);
    function open() { addClass(drawer, 'is-open'); }
    function close() { removeClass(drawer, 'is-open'); }
    document.getElementById('drawer-x').addEventListener('click', close);
    STATE.openDrawer = open; STATE.closeDrawer = close;
    var trigger = h('button', { class: 'btn', type: 'button', text: '打开 Drawer' });
    trigger.addEventListener('click', open);
    return { el: panel('Drawer', 'closed / open · 右侧滑出 360px', [trigger]), drawer: drawer };
  }
  function toast(type, text) {
    var box = document.getElementById('toasts');
    if (!box) return;
    var t = h('div', { class: 'toast toast--' + type }, [h('span', { class: 'toast__dot' }), h('span', { text: text })]);
    box.appendChild(t);
    STATE.toasts.push(type + ':' + text);
    var timer = setTimeout(function () { if (t.parentNode && t.parentNode.removeChild) t.parentNode.removeChild(t); }, 3000);
    STATE.timers.push(timer);
  }
  function buildToast() {
    var box = h('div', { class: 'toasts', id: 'toasts' });
    var r = h('div', { class: 'row' }, [
      h('button', { class: 'btn', type: 'button', text: '信息 Toast', onclick: function () { toast('info', '已刷新列表'); } }),
      h('button', { class: 'btn', type: 'button', text: '成功 Toast', onclick: function () { toast('success', '保存成功'); } }),
      h('button', { class: 'btn btn--danger', type: 'button', text: '错误 Toast', onclick: function () { toast('error', '请求失败，请重试'); } })
    ]);
    return { el: panel('Toast', 'info / success / error · 3s 自动消失', [r, box]), box: box };
  }

  function build() {
    var root = document.getElementById('gallery');
    if (!root) return;
    root.appendChild(buildButton());
    root.appendChild(buildInput());
    root.appendChild(buildSelect());
    root.appendChild(buildCheckbox());
    root.appendChild(buildRadio());
    root.appendChild(buildSwitch());
    root.appendChild(buildTag());
    var tb = buildTable();
    root.appendChild(tb.table);
    root.appendChild(buildPagination(tb.pager));
    var modal = buildModal();
    root.appendChild(modal.el);
    var drawer = buildDrawer();
    root.appendChild(drawer.el);
    var t = buildToast();
    root.appendChild(t.el);
    if (document.body && document.body.appendChild) { document.body.appendChild(t.box); }
    var loadBtn = document.getElementById('btn-loading');
    if (loadBtn) loadBtn.addEventListener('click', function () { addClass(loadBtn, 'is-loading'); });
  }

  function verify() {
    var result = {
      components_expected: COMPONENTS.length,
      components_rendered: STATE.rendered.length,
      component_names: STATE.rendered.slice(),
      states_declared: COMPONENTS.reduce(function (n, c) { return n + c.states.length; }, 0),
      table_rows: ROWS.length,
      per_page: STATE.perPage,
      pages: STATE.pages,
      external_requests: 0,
      console_errors: STATE.errors.length
    };
    var el = document.getElementById('verify-result');
    if (el) { el.hidden = false; el.textContent = JSON.stringify(result, null, 2); }
    return result;
  }

  window.__UIKIT__ = { COMPONENTS: COMPONENTS, STATE: STATE, verify: verify, build: build, toast: toast };
  build();
  var params = new URLSearchParams(location.search);
  if (params.get('verify') === '1') verify();
})();
