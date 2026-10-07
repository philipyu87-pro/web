/* ============================================================
   茶杯头 · 军械库页面 — 渲染与交互
   ============================================================ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* 官方图标；缺图时用手绘 SVG 兜底 */
const ICONS = window.ICON_IMAGES || {};
const FALLBACK_SVG = {
  cursed: `<path d="M50 8l38 22v40L50 92 12 70V30z"/><path d="M50 8v84" stroke="var(--paper)" stroke-width="5"/>
    <path d="M12 30l38 22 38-22" fill="none" stroke="var(--paper)" stroke-width="5"/>
    <circle cx="50" cy="52" r="9" fill="var(--paper)"/><circle cx="50" cy="52" r="3.5"/>`,
  beam: `<rect x="4" y="36" width="92" height="28" rx="14"/><rect x="10" y="42" width="80" height="16" rx="8" fill="var(--paper)"/>
    <path d="M4 24l14 8M96 24L82 32M4 76l14-8M96 76l-14-8" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  invinc: `<circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="7"/>
    <path d="M50 16l10 22 24 3-18 17 5 24-21-12-21 12 5-24-18-17 24-3z"/>`,
  bomb: `<circle cx="46" cy="60" r="34"/><circle cx="34" cy="48" r="7" fill="var(--paper)"/>
    <path d="M62 30l12-12" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M74 18c4-6 10-6 12-2" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M20 92h52" stroke="var(--paper)" stroke-width="6" stroke-linecap="round"/>`,
  chalice: `<path d="M22 14h56l-8 26c0 16-12 22-20 24v10h18v10H32V64c-8-2-20-8-20-24z"/>
    <path d="M30 78h40l-6 12H36z"/><path d="M34 22h32" stroke="var(--paper)" stroke-width="5"/>
    <circle cx="50" cy="40" r="6" fill="var(--paper)"/>`
};
const iconOf = (id, cls, alt) => {
  const src = ICONS[id];
  if (!src) return `<span class="${cls} is-fallback"><svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${FALLBACK_SVG[id] || ''}</svg></span>`;
  /* data-fb 记录兜底图标 id；加载失败时由 bindFallbacks 在 DOM 层换成手绘 SVG */
  return `<img class="${cls}" src="${src}" alt="${esc(alt || '')}" loading="lazy" data-fb="${esc(id)}">`;
};

/* 图片加载失败 → 替换为手绘 SVG 兜底（DOM 层处理，避免内联属性引号冲突） */
function bindFallbacks(root = document) {
  $$('img[data-fb]', root).forEach((img) => {
    const swap = () => {
      const id = img.dataset.fb;
      const span = document.createElement('span');
      span.className = img.className + ' is-fallback';
      span.innerHTML = `<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${FALLBACK_SVG[id] || ''}</svg>`;
      img.replaceWith(span);
    };
    img.addEventListener('error', swap);
    if (img.complete && img.naturalWidth === 0) swap();
  });
}

/* ---------- 跑酷关卡 ---------- */
function rgCard(l, i) {
  return `
    <article class="card rg-card" style="--accent:${l.accent}" data-id="${l.id}" role="button" tabindex="0"
             aria-label="${esc(l.cn)} ${esc(l.en)} 详情">
      <span class="badge">${esc(l.isle)}</span>
      <div class="card-shot">${iconOf(l.id, 'rg-img', l.cn)}</div>
      <div class="card-body">
        <div class="card-top">
          <span class="card-names">
            <span class="card-idx">No.${String(i + 1).padStart(2, '0')} · ${l.coins} 枚金币</span>
            <span class="card-cn">${esc(l.cn)}</span>
            <span class="card-en">${esc(l.en.toUpperCase())}</span>
          </span>
        </div>
        <p class="card-tagline">${esc(l.tagline)}</p>
        <div class="card-level">小首领 <b>${esc(l.miniboss.split('（')[0].trim())}</b></div>
        <div class="card-more">查看分段与打法 →</div>
      </div>
    </article>`;
}

function rgModal(l) {
  return `
    <div class="m-head" style="--accent:${l.accent}">
      <div class="m-shot">${iconOf(l.id, 'm-img', l.cn)}</div>
      <div class="m-title">
        <h3 id="mTitle">${esc(l.cn)}</h3>
        <div class="en">${esc(l.en.toUpperCase())}</div>
        <div class="tag">${esc(l.tagline)}</div>
        <div class="m-facts">
          <span class="fact"><i>区域</i>${esc(l.isle)}</span>
          <span class="fact"><i>金币</i>${l.coins} 枚</span>
          <span class="fact"><i>小首领</i>${esc(l.miniboss)}</span>
        </div>
      </div>
    </div>
    <div class="m-body">
      <p class="m-intro">${esc(l.scene)}</p>

      <div class="m-sec">
        <h4>关卡分段</h4>
        <ol class="m-list">${l.sections.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      </div>

      <div class="m-sec">
        <h4>敌人图鉴</h4>
        <div class="enemy-table">
          ${l.enemies.map(([n, d]) => `<div class="enemy-row"><b>${esc(n)}</b><span>${esc(d)}</span></div>`).join('')}
        </div>
      </div>

      <div class="m-sec">
        <h4>可格挡（粉色）</h4>
        <div class="chips">${l.parries.map((p) => `<span class="chip-pink">✧ ${esc(p)}</span>`).join('')}</div>
      </div>

      <div class="m-sec">
        <h4>通关要点</h4>
        <ol class="m-list">${l.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>
      </div>

      <div class="m-sec">
        <h4>推荐配置</h4>
        <div class="m-loadout"><span class="badge-l">LOADOUT</span> ${esc(l.loadout)}</div>
      </div>
    </div>`;
}

/* ---------- 武器 ---------- */
const MAX_DPS = 42;
function weaponCard(w) {
  const pct = Math.min(100, (w.dps / MAX_DPS) * 100);
  return `
    <article class="card weapon-card" style="--accent:${w.accent}">
      ${w.dlc ? '<span class="badge badge-dlc">DLC</span>' : ''}
      <div class="w-top">
        ${iconOf(w.id, 'w-img', w.cn)}
        <div class="w-names">
          <span class="card-cn">${esc(w.cn)}</span>
          <span class="card-en">${esc(w.en.toUpperCase())}</span>
          <span class="w-tag">${esc(w.tag)}</span>
        </div>
      </div>
      <div class="w-stats">
        <div class="w-stat"><i>单发</i><b>${esc(w.dmg)}</b></div>
        <div class="w-stat"><i>售价</i><b>${esc(w.price)}</b></div>
      </div>
      <div class="dps-row">
        <span class="dps-label">DPS</span>
        <div class="dps-bar"><span style="width:${pct}%;background:${w.accent}"></span></div>
        <b class="dps-num">${w.dps.toFixed(1)}</b>
      </div>
      <p class="w-desc">${esc(w.desc)}</p>
      <div class="w-ex"><span class="badge-l">EX</span> ${esc(w.ex)}</div>
      <ul class="w-pros">
        <li class="good">${esc(w.good)}</li>
        <li class="bad">${esc(w.bad)}</li>
      </ul>
    </article>`;
}

/* ---------- 护符 ---------- */
function charmCard(c) {
  return `
    <article class="card charm-card" style="--accent:${c.accent}">
      ${c.dlc ? '<span class="badge badge-dlc">DLC</span>' : ''}
      <div class="c-top">
        ${iconOf(c.id, 'c-img', c.cn)}
        <div class="w-names">
          <span class="card-cn">${esc(c.cn)}</span>
          <span class="card-en">${esc(c.en.toUpperCase())}</span>
          <span class="w-tag">${esc(c.src)}</span>
        </div>
      </div>
      <p class="c-effect">${esc(c.effect)}</p>
      <p class="c-note">${esc(c.note)}</p>
      <div class="c-pros">
        <span class="good-tag">+ ${esc(c.pros)}</span>
        <span class="bad-tag">− ${esc(c.cons)}</span>
      </div>
    </article>`;
}

/* ---------- 必杀技 ---------- */
function superCard(s) {
  return `
    <article class="super-card" style="--accent:${s.accent}">
      <div class="s-head">
        ${iconOf(s.id, 's-img', s.cn)}
        <div>
          <span class="s-no">SUPER ${esc(s.no)}</span>
          <h4>${esc(s.cn)}</h4>
          <div class="s-en">${esc(s.en.toUpperCase())}</div>
        </div>
      </div>
      <div class="s-facts">
        <span class="fact"><i>获取</i>${esc(s.get)}</span>
        <span class="fact"><i>伤害</i>${esc(s.dmg)}</span>
      </div>
      <p class="s-desc">${esc(s.desc)}</p>
      <div class="s-two">
        <div><h5>适合</h5><ul class="m-list">${s.good.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div><h5>注意</h5><ul class="m-list">${s.bad.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      </div>
      <div class="s-tip"><b>TIP</b> ${esc(s.tip)}</div>
    </article>`;
}
function extraCard(s) {
  return `
    <article class="super-card extra" style="--accent:${s.accent}">
      <div class="s-head">
        ${iconOf(s.id, 's-img', s.cn)}
        <div>
          <span class="s-no">SPECIAL</span>
          <h4>${esc(s.cn)}</h4>
          <div class="s-en">${esc(s.en.toUpperCase())}</div>
        </div>
      </div>
      <div class="s-facts">
        <span class="fact"><i>获取</i>${esc(s.get)}</span>
        <span class="fact"><i>伤害</i>${esc(s.dmg)}</span>
      </div>
      <p class="s-desc">${esc(s.desc)}</p>
      <div class="s-tip"><b>TIP</b> ${esc(s.tip)}</div>
    </article>`;
}

/* ---------- 弹层 ---------- */
const modal = $('#modal');
let mIdx = 0;
function openModal(i) {
  mIdx = i;
  paintModal();
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  $('.modal-panel').scrollTop = 0;
  $('.modal-close').focus();
}
function paintModal() {
  const l = RG_LEVELS[mIdx];
  $('#modalBody').innerHTML = rgModal(l);
  bindFallbacks($('#modalBody'));
  $('#modalIndex').textContent = `${mIdx + 1} / ${RG_LEVELS.length}`;
  $('#prevBtn').disabled = mIdx === 0;
  $('#nextBtn').disabled = mIdx === RG_LEVELS.length - 1;
}
function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}
function step(d) {
  const n = mIdx + d;
  if (n < 0 || n >= RG_LEVELS.length) return;
  mIdx = n;
  paintModal();
  $('.modal-panel').scrollTop = 0;
}

/* ---------- 事件 ---------- */
$('#rgGrid').addEventListener('click', (e) => {
  const c = e.target.closest('.rg-card');
  if (c) openModal(RG_LEVELS.findIndex((x) => x.id === c.dataset.id));
});
$('#rgGrid').addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const c = e.target.closest('.rg-card');
  if (c) { e.preventDefault(); openModal(RG_LEVELS.findIndex((x) => x.id === c.dataset.id)); }
});
modal.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeModal(); });
$('#prevBtn').addEventListener('click', () => step(-1));
$('#nextBtn').addEventListener('click', () => step(1));
document.addEventListener('keydown', (e) => {
  if (modal.hidden) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});

/* ---------- 数字滚动 ---------- */
function countUp(el) {
  const target = +el.dataset.count;
  const dur = 1100, t0 = performance.now();
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { countUp(en.target); io.unobserve(en.target); } });
}, { threshold: 0.4 });
$$('[data-count]').forEach((el) => io.observe(el));

/* ---------- 初始化 ---------- */
$('#rgIntro').textContent = RG_INFO.intro;
$('#rgRules').innerHTML = RG_INFO.rules
  .map(([k, v]) => `<div class="info-item"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('');
$('#rgGrid').innerHTML = RG_LEVELS.map(rgCard).join('');
$('#weaponGrid').innerHTML = WEAPONS.map(weaponCard).join('');
$('#charmGrid').innerHTML = CHARMS.map(charmCard).join('');
$('#mausIntro').textContent = MAUSOLEUM.intro;
$('#mausList').innerHTML = MAUSOLEUM.list
  .map(([a, b, c]) => `<div class="info-item"><b>${esc(a)}</b><span>${esc(b)} · 奖励：${esc(c)}</span></div>`).join('');
$('#superGrid').innerHTML = SUPERS.map(superCard).join('');
$('#superExtra').innerHTML = SUPER_EXTRA.map(extraCard).join('');
bindFallbacks(document);
