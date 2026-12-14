(() => {
  'use strict';

  const DEFAULT_RATE = 7.7756;
  const BASIC = { new: { bw: 653, color: 903 }, subsequent: 300, renewal: 653 };
  const GRACE_SURCHARGE = 326.5;

  const byCode = Object.fromEntries(CP_DATA.map((x) => [x.c, x]));
  const regions = ['全部', '区域组织', '欧洲', '亚洲', '美洲', '非洲', '大洋洲'];

  const state = {
    type: 'new',
    color: 'bw',
    classes: 3,
    selected: new Set(['US', 'EU']),
    grace: false,
    rate: DEFAULT_RATE,
    region: '全部',
    query: ''
  };

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  /* ── 计算 ── */

  function ruleFee(rule, n) {
    if (!rule) return 0;
    switch (rule.t) {
      case 'flat': return rule.a;
      case 'pc': return rule.a * n;
      case 'f': return rule.a + Math.max(0, n - 1) * rule.b;
      case 'f2': return rule.a + Math.max(0, n - 2) * rule.b;
      case 'u3': return rule.a + Math.max(0, n - 3) * rule.b;
      case 'fsa': return rule.a + (n >= 2 ? rule.b : 0) + Math.max(0, n - 2) * rule.c;
      default: return 0;
    }
  }

  function computeFor(n) {
    const cps = Array.from(state.selected).map((c) => byCode[c]).filter(Boolean);
    const comp = cps.filter((x) => !x.d);
    const inds = cps.filter((x) => x.d);
    const basic = state.type === 'new' ? BASIC.new[state.color] : BASIC[state.type];
    const complementary = comp.length * 100;
    const supplementary = state.type !== 'subsequent' && comp.length > 0
      ? Math.max(0, n - 3) * 100
      : 0;
    const grace = state.type === 'renewal' && state.grace;

    let individual = 0;
    let cpRows = [];
    inds.forEach((cp) => {
      let rule = state.type === 'renewal' ? cp.v : cp.d;
      if (grace && cp.g) rule = cp.g;
      let fee = ruleFee(rule, n);
      if (grace && cp.gs) fee += cp.gs;
      individual += fee;
      cpRows.push({ cp, fee, rule });
    });

    comp.forEach((cp) => {
      cpRows.push({ cp, fee: 100, rule: null });
    });

    const surcharge = grace ? GRACE_SURCHARGE : 0;
    const total = basic + complementary + supplementary + individual + surcharge;

    return { n, cps, comp, inds, basic, complementary, supplementary, individual, surcharge, total, cpRows };
  }

  /* ── 格式化 ── */

  function fmt(n) {
    const r = Math.round(n * 10) / 10;
    if (Math.abs(r - Math.round(r)) < 0.001) return Math.round(r).toLocaleString('zh-CN');
    return r.toLocaleString('zh-CN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }
  function fmtCny(n) {
    return Math.round(n).toLocaleString('zh-CN');
  }
  function ruleLabel(rule) {
    if (!rule) return '补充费 100 / 方';
    switch (rule.t) {
      case 'flat': return `每件 ${fmt(rule.a)}`;
      case 'pc': return `每类 ${fmt(rule.a)}`;
      case 'f': return `首类 ${fmt(rule.a)} + ${fmt(rule.b)}/增类`;
      case 'f2': return `前 2 类 ${fmt(rule.a)} + ${fmt(rule.b)}/增类`;
      case 'u3': return `3 类内 ${fmt(rule.a)} + ${fmt(rule.b)}/增类`;
      case 'fsa': return `首类 ${fmt(rule.a)} + 第二类 ${fmt(rule.b)} + ${fmt(rule.c)}/增类`;
      default: return '';
    }
  }

  /* ── 选择缔约方 ── */

  function renderRegionPills() {
    $('#regionPills').innerHTML = regions.map((r) =>
      `<button type="button" class="pill${state.region === r ? ' is-active' : ''}" data-region="${r}">${r}</button>`
    ).join('');
  }

  function matches(cp) {
    if (state.region !== '全部' && cp.r !== state.region) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    return [cp.zh, cp.en, cp.c, cp.alias || ''].join(' ').toLowerCase().includes(q);
  }

  function renderCpList() {
    const groups = regions.slice(1);
    let html = '';
    groups.forEach((g) => {
      const items = CP_DATA.filter((cp) => cp.r === g && matches(cp));
      if (!items.length) return;
      html += `<div class="cp-group"><div class="cp-group-title">${g}<span>${items.length}</span></div><div class="cp-grid">`;
      items.forEach((cp) => {
        const on = state.selected.has(cp.c);
        html += `<button type="button" class="cp${on ? ' is-selected' : ''}" data-code="${cp.c}" aria-pressed="${on}">
          <span class="cp-main"><span class="cp-zh">${cp.zh}</span><span class="cp-code">${cp.c}</span></span>
          <span class="cp-tag">${cp.d ? '单独' : '补充'}</span>
        </button>`;
      });
      html += '</div></div>';
    });
    if (!html) html = '<p class="cp-empty">没有匹配的缔约方，试试“美国”“EU”“非洲”等关键词。</p>';
    $('#cpList').innerHTML = html;
  }

  function renderSelectedLine() {
    const cps = Array.from(state.selected).map((c) => byCode[c]).filter(Boolean);
    const ind = cps.filter((x) => x.d).length;
    const comp = cps.length - ind;
    if (!cps.length) {
      $('#selectedLine').innerHTML = '<span class="muted">尚未选择指定缔约方</span>';
      return;
    }
    const names = cps.map((x) => x.zh).join('、');
    $('#selectedLine').innerHTML = `<strong>已选 ${cps.length} 方</strong><span class="sep">·</span>单独规费 ${ind} 方<span class="sep">·</span>补充费 ${comp} 方<span class="selected-names" title="${names}">${names}</span>`;
  }

  /* ── 结果 ── */

  let displayed = 0;
  let animToken = 0;
  function animateTotal(target) {
    const token = ++animToken;
    const start = displayed;
    const t0 = performance.now();
    const dur = 420;
    function step(t) {
      if (token !== animToken) return;
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      displayed = start + (target - start) * eased;
      $('#totalChf').textContent = fmt(displayed);
      if (p < 1) requestAnimationFrame(step);
      else { displayed = target; $('#totalChf').textContent = fmt(target); }
    }
    requestAnimationFrame(step);
  }

  function bar(key, label, amount, total) {
    const pct = total > 0 ? (amount / total) * 100 : 0;
    if (pct <= 0) return '';
    return `<span class="seg seg-${key}" style="width:${pct}%" title="${label} ${fmt(amount)} CHF"></span>`;
  }

  function renderResult() {
    const r = computeFor(state.classes);
    $('#contextLine').textContent = `${state.type === 'new' ? '新申请' : state.type === 'subsequent' ? '后期指定' : '续展'} · ${state.type === 'new' ? (state.color === 'color' ? '彩色图样' : '黑白图样') : '不区分图样'} · ${state.classes} 类 · ${r.cps.length} 方`;

    animateTotal(r.total);
    $('#totalCny').textContent = fmtCny(r.total * state.rate);
    $('#mobileTotal').textContent = `CHF ${fmt(r.total)}`;
    $('#rateEcho').textContent = `1 CHF = ¥${state.rate.toFixed(4)}`;

    const allIndividual = r.cps.length > 0 && r.comp.length === 0;
    let hint = '';
    if (!r.cps.length) hint = '请选择指定缔约方；当前仅计基础注册费。';
    else if (state.type === 'subsequent') hint = '后期指定不收附加注册费，仅计基础费 300 瑞郎与各方费用。';
    else if (allIndividual) hint = '全部指定方按单独规费计费，不再计收补充费与附加注册费。';
    else if (state.classes > 3) hint = `含 ${r.comp.length} 个补充费缔约方，第 4 类起每类加收 100 瑞郎。`;
    else hint = '类别数未超过 3 类，当前不产生附加注册费。';
    $('#resultHint').textContent = hint;

    const total = r.total;
    $('#stackBar').innerHTML =
      bar('basic', '基础注册费', r.basic, total) +
      bar('comp', '补充注册费', r.complementary, total) +
      bar('supp', '附加注册费', r.supplementary, total) +
      bar('ind', '单独规费', r.individual, total) +
      bar('grace', '宽展期附加费', r.surcharge, total);

    const rows = [
      { k: 'basic', label: '基础注册费', sub: state.type === 'new' ? (state.color === 'color' ? '彩色图样' : '黑白图样') : state.type === 'subsequent' ? '后期指定' : '续展（10 年）', v: r.basic },
      { k: 'comp', label: '补充注册费', sub: r.comp.length ? `100 × ${r.comp.length} 方` : '无补充费缔约方', v: r.complementary },
      { k: 'supp', label: '附加注册费', sub: state.type === 'subsequent' ? '后期指定不适用' : (r.comp.length ? `100 × ${Math.max(0, state.classes - 3)} 类（超 3 类部分）` : '全部为单独规费缔约方'), v: r.supplementary },
      { k: 'ind', label: '单独规费', sub: r.inds.length ? `${r.inds.length} 方，按各自类别结构` : '未指定单独规费缔约方', v: r.individual },
      { k: 'grace', label: '宽展期附加费', sub: state.type === 'renewal' && state.grace ? '基础费的 50%' : '未使用宽展期', v: r.surcharge }
    ];

    $('#breakdown').innerHTML = rows.map((x) => `
      <div class="line${x.v === 0 ? ' is-zero' : ''}">
        <div class="line-label"><span class="dot dot-${x.k}"></span><div><strong>${x.label}</strong><small>${x.sub}</small></div></div>
        <div class="line-value">${x.v === 0 ? '—' : fmt(x.v)}</div>
      </div>`).join('');

    const marginal = state.classes < 45 ? computeFor(state.classes + 1).total - total : null;
    $('#marginal').textContent = marginal === null ? '已达 45 类上限' : `+ ${fmt(marginal)} CHF`;

    renderCpTable(r);
    renderChart();
    renderNotes(r);
    $('#cpCount').textContent = r.cps.length;
    $('#copyBtn').disabled = r.cps.length === 0;
  }

  function renderCpTable(r) {
    if (!r.cps.length) {
      $('#cpDetail').innerHTML = '<p class="muted" style="padding:12px 0">未选择缔约方。</p>';
      return;
    }
    const rows = r.cpRows.slice().sort((a, b) => b.fee - a.fee);
    $('#cpDetail').innerHTML = `
      <table class="cp-table">
        <thead><tr><th>缔约方</th><th>计费方式</th><th class="num">本次（CHF）</th></tr></thead>
        <tbody>${rows.map(({ cp, fee, rule }) => `
          <tr>
            <td><span class="t-zh">${cp.zh}</span><span class="t-code">${cp.c}${cp.note ? ' · 注' : ''}</span></td>
            <td class="t-rule">${ruleLabel(rule)}</td>
            <td class="num">${fmt(fee)}</td>
          </tr>`).join('')}
        </tbody>
      </table>
      <p class="table-note">“单独”按该缔约方单独规费计算；“补充”为 100 瑞郎/方。宽展期内续展的缔约方单独规费可能不同，已按宽展期费率计。</p>
      ${r.cps.filter((x) => x.note).map((x) => `<p class="cp-note"><b>${x.zh}</b>：${x.note}</p>`).join('')}`;
  }

  function renderChart() {
    const maxN = Math.max(10, state.classes);
    let ns = [];
    for (let i = 1; i <= Math.min(10, maxN); i++) ns.push(i);
    if (state.classes > 10) ns.push(state.classes);
    const vals = ns.map((n) => ({ n, v: computeFor(n).total }));
    const max = Math.max(...vals.map((x) => x.v), 1);
    $('#classChart').innerHTML = vals.map(({ n, v }) => {
      const h = Math.max(4, (v / max) * 100);
      return `<div class="bar-item${n === state.classes ? ' is-current' : ''}">
        <span class="bar-val">${n === state.classes ? fmt(v) : ''}</span>
        <span class="bar" style="height:${h}%"></span>
        <span class="bar-label">${n}</span>
      </div>`;
    }).join('');
    $('#chartCaption').textContent = state.classes > 10
      ? `1–10 类与当前 ${state.classes} 类的官费对比（CHF）`
      : '1–10 类的官费变化（CHF）';
  }

  function renderNotes(r) {
    const notes = [];
    if (state.type === 'new' && r.comp.length && state.classes > 3) {
      notes.push(`本次含 ${r.comp.length} 个按补充费计费的缔约方，因此第 4 类起每类加收 100 瑞郎；该附加费按件计收一次，不按缔约方重复。`);
    }
    if (state.type !== 'subsequent' && r.cps.length && !r.comp.length) {
      notes.push('本次指定的全部缔约方均按单独规费计费。依 WIPO 费用表，只有在指定了按补充费计费的缔约方时，才加收超 3 类的附加注册费。');
    }
    if (state.type === 'subsequent') {
      notes.push('后期指定的基础费为 300 瑞郎，且不收取附加注册费（WIPO 费用表第 5 项）；单独规费仍按各缔约方的“指定申请”标准计。');
    }
    if (state.type === 'renewal') {
      notes.push(state.grace
        ? '续展宽展期为基础费 653 瑞郎的 50%，即 326.5 瑞郎；部分缔约方的宽展期单独规费也高于正常续展。'
        : '续展按 10 年一期计算。逾期未续展的，可在 6 个月宽展期内办理，并加收 326.5 瑞郎。');
    }
    if (state.selected.has('CH') || state.selected.has('IT') || state.selected.has('BG') || state.selected.has('VN') || state.selected.has('BY') || state.selected.has('UA') || state.selected.has('KZ')) {
      notes.push('瑞士、意大利、保加利亚、越南、白俄罗斯、乌克兰、哈萨克斯坦等与中国同为《马德里协定》和《议定书》缔约方，单独规费声明在双边关系中不产生效力，按补充费 100 瑞郎计（议定书第 9 条之六）。');
    }
    if (state.selected.has('SA') || state.selected.has('ID') || state.selected.has('SY')) {
      notes.push('沙特（2026-10-08 加入）、印尼（2026-10-24 调价）、叙利亚（2026-12-05 调价）适用最新费率；商标局单独规费表部分金额尚未同步，实际以缴费通知为准。');
    }
    if (state.selected.has('CA') || state.selected.has('CO')) {
      notes.push('加拿大、哥伦比亚已公布 2027-01-01 起的新单独规费；本工具按 2026-12-13 现行费率计算。');
    }
    notes.push(`人民币金额按 1 CHF = ¥${state.rate.toFixed(4)} 估算；商标局实际按收文日中国银行零点卖出价折算。`);
    notes.push('商标局自 2011-02-01 起不再收取马德里申请及后续业务手续费，以上均为 WIPO 规费，不含代理服务费。');
    $('#notes').innerHTML = notes.map((t) => `<li>${t}</li>`).join('');
  }

  /* ── 交互 ── */

  function syncControls() {
    $$('.type-card').forEach((b) => {
      const on = b.dataset.type === state.type;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on);
    });
    $$('.color-card').forEach((b) => {
      const on = b.dataset.color === state.color;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on);
      b.disabled = state.type !== 'new';
    });
    $('#colorStep .color-grid').classList.toggle('is-disabled', state.type !== 'new');
    $('#colorNote').hidden = state.type === 'new';
    $('#graceStep').hidden = state.type !== 'renewal';
    $('#graceToggle').checked = state.grace;
    $('#classInput').value = state.classes;
    const gh = $('#graceHint');
    gh.classList.toggle('is-on', state.grace);
    gh.textContent = state.grace
      ? '已启用：宽展期加收 326.5 CHF；部分缔约方单独规费也按宽展期标准计。'
      : '未启用：按正常续展费率计算。';
  }

  function update() {
    renderSelectedLine();
    renderResult();
  }

  function bind() {
    $$('.type-card').forEach((b) => b.addEventListener('click', () => {
      state.type = b.dataset.type;
      if (state.type !== 'new') state.color = 'bw';
      if (state.type !== 'renewal') state.grace = false;
      syncControls();
      update();
    }));

    $$('.color-card').forEach((b) => b.addEventListener('click', () => {
      if (state.type !== 'new') return;
      state.color = b.dataset.color;
      syncControls();
      update();
    }));

    const setClasses = (n) => {
      state.classes = Math.min(45, Math.max(1, n));
      syncControls();
      update();
    };
    $('#classMinus').addEventListener('click', () => setClasses(state.classes - 1));
    $('#classPlus').addEventListener('click', () => setClasses(state.classes + 1));
    $('#classInput').addEventListener('change', (e) => setClasses(parseInt(e.target.value, 10) || 1));
    $$('.quick-class').forEach((b) => b.addEventListener('click', () => setClasses(parseInt(b.dataset.n, 10))));

    $('#cpList').addEventListener('click', (e) => {
      const btn = e.target.closest('.cp');
      if (!btn) return;
      const code = btn.dataset.code;
      if (state.selected.has(code)) state.selected.delete(code);
      else state.selected.add(code);
      btn.classList.toggle('is-selected', state.selected.has(code));
      btn.setAttribute('aria-pressed', state.selected.has(code));
      update();
    });

    $('#cpSearch').addEventListener('input', (e) => {
      state.query = e.target.value;
      renderCpList();
    });

    $('#regionPills').addEventListener('click', (e) => {
      const b = e.target.closest('.pill');
      if (!b) return;
      state.region = b.dataset.region;
      renderRegionPills();
      renderCpList();
    });

    $$('.preset').forEach((b) => b.addEventListener('click', () => {
      state.selected = new Set(b.dataset.preset.split(','));
      renderCpList();
      update();
    }));

    $('#clearBtn').addEventListener('click', () => {
      state.selected.clear();
      renderCpList();
      update();
    });

    $('#selectVisibleBtn').addEventListener('click', () => {
      CP_DATA.filter(matches).forEach((cp) => state.selected.add(cp.c));
      renderCpList();
      update();
    });

    $('#graceToggle').addEventListener('change', (e) => {
      state.grace = e.target.checked;
      syncControls();
      update();
    });

    $('#rateInput').addEventListener('change', (e) => {
      const v = parseFloat(e.target.value);
      if (Number.isFinite(v) && v > 0.01 && v < 30) {
        state.rate = v;
        e.target.value = v.toFixed(4);
        update();
      } else {
        e.target.value = state.rate.toFixed(4);
      }
    });

    $('#rateReset').addEventListener('click', () => {
      state.rate = DEFAULT_RATE;
      $('#rateInput').value = DEFAULT_RATE.toFixed(4);
      update();
    });

    $('#copyBtn').addEventListener('click', async () => {
      const r = computeFor(state.classes);
      const lines = [
        '马德里商标官费估算',
        `业务：${state.type === 'new' ? '新申请' : state.type === 'subsequent' ? '后期指定' : '续展'}｜图样：${state.type === 'new' ? (state.color === 'color' ? '彩色' : '黑白') : '不区分'}｜类别：${state.classes}`,
        `指定：${r.cps.map((x) => x.zh).join('、') || '无'}`,
        `基础注册费：${fmt(r.basic)} CHF`,
        `补充注册费：${fmt(r.complementary)} CHF`,
        `附加注册费：${fmt(r.supplementary)} CHF`,
        `单独规费：${fmt(r.individual)} CHF`,
        `宽展期附加费：${fmt(r.surcharge)} CHF`,
        `合计：${fmt(r.total)} CHF，约 ¥${fmtCny(r.total * state.rate)}（1 CHF = ¥${state.rate.toFixed(4)}）`,
        '来源：WIPO 费用表 / 国家知识产权局商标局收费标准，数据截至 2026-12-13。'
      ];
      try {
        await navigator.clipboard.writeText(lines.join('\n'));
        $('#copyBtn').textContent = '已复制';
        setTimeout(() => { $('#copyBtn').textContent = '复制费用摘要'; }, 1800);
      } catch {
        $('#copyBtn').textContent = '复制失败';
        setTimeout(() => { $('#copyBtn').textContent = '复制费用摘要'; }, 1800);
      }
    });
  }

  function init() {
    renderRegionPills();
    renderCpList();
    syncControls();
    $('#rateInput').value = DEFAULT_RATE.toFixed(4);
    bind();
    update();
  }

  init();
})();
