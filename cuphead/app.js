/* ============================================================
   茶杯头 CUPHEAD · BOSS 图鉴 — 交互逻辑
   ============================================================ */

/* ---------- 手绘风矢量徽章（viewBox 0 0 100 100） ---------- */
const P = 'var(--paper)';
const MOTIFS = {
  root: `<ellipse cx="28" cy="68" rx="17" ry="13"/><circle cx="63" cy="54" r="15"/>
    <path d="M63 39c0-9 5-13 5-13s5 4 5 13"/><path d="M19 84h19l-10 15z"/>
    <circle cx="24" cy="65" r="2.6" fill="${P}"/><circle cx="32" cy="65" r="2.6" fill="${P}"/>
    <circle cx="58" cy="52" r="2.4" fill="${P}"/><circle cx="68" cy="52" r="2.4" fill="${P}"/>`,

  goopy: `<path d="M22 76c0-28 12-44 28-44s28 16 28 44c0 12-13 18-28 18s-28-6-28-18z"/>
    <circle cx="38" cy="54" r="7.5" fill="${P}"/><circle cx="62" cy="54" r="7.5" fill="${P}"/>
    <circle cx="39" cy="55" r="3"/><circle cx="63" cy="55" r="3"/>
    <path d="M40 70q10 9 20 0" stroke="${P}" stroke-width="4" fill="none" stroke-linecap="round"/>`,

  frogs: `<circle cx="30" cy="62" r="22"/><circle cx="70" cy="62" r="22"/>
    <circle cx="23" cy="54" r="6.5" fill="${P}"/><circle cx="37" cy="54" r="6.5" fill="${P}"/>
    <circle cx="63" cy="54" r="6.5" fill="${P}"/><circle cx="77" cy="54" r="6.5" fill="${P}"/>
    <circle cx="24" cy="55" r="2.6"/><circle cx="38" cy="55" r="2.6"/><circle cx="64" cy="55" r="2.6"/><circle cx="78" cy="55" r="2.6"/>
    <path d="M22 72q8 9 16 0M62 72q8 9 16 0" stroke="${P}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,

  zeppelin: `<ellipse cx="44" cy="44" rx="36" ry="17"/><path d="M80 44l16-15v30z"/><rect x="26" y="58" width="34" height="12" rx="5"/>
    <path d="M4 28v32" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>
    <circle cx="44" cy="44" r="6" fill="${P}"/><circle cx="36" cy="72" r="3" fill="${P}"/><circle cx="52" cy="72" r="3" fill="${P}"/>`,

  flower: `<path d="M50 98V62" stroke="currentColor" stroke-width="7"/>
    <path d="M50 78c-16 2-22-8-22-8s10-8 22 0" />
    <circle cx="50" cy="18" r="14"/><circle cx="72" cy="30" r="14"/><circle cx="72" cy="54" r="14"/>
    <circle cx="50" cy="66" r="14"/><circle cx="28" cy="54" r="14"/><circle cx="28" cy="30" r="14"/>
    <circle cx="50" cy="42" r="17" fill="${P}"/>
    <circle cx="43" cy="38" r="3.4"/><circle cx="57" cy="38" r="3.4"/>
    <path d="M42 50q8 8 16 0" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,

  candy: `<path d="M32 54c-2-18 6-28 18-28s20 10 18 28z"/><path d="M30 52h40l-7 38H37z"/>
    <circle cx="50" cy="20" r="7" fill="${P}"/>
    <path d="M40 62l20-8M42 74l20-8" stroke="${P}" stroke-width="4.5" stroke-linecap="round"/>`,

  genie: `<path d="M24 64h50l-9 20H33z"/><path d="M74 64l20-6v8l-20 8z"/>
    <path d="M24 64c-9 0-13-7-13-13s4-13 13-13" fill="none" stroke="currentColor" stroke-width="7"/>
    <path d="M40 52c-11-9-6-22 5-26s14-15 7-24" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
    <circle cx="36" cy="74" r="3.4" fill="${P}"/><circle cx="58" cy="74" r="3.4" fill="${P}"/>`,

  clown: `<path d="M28 36l22-28 22 28z"/><circle cx="50" cy="8" r="7"/>
    <circle cx="50" cy="60" r="27"/>
    <circle cx="41" cy="54" r="6" fill="${P}"/><circle cx="59" cy="54" r="6" fill="${P}"/>
    <circle cx="42" cy="55" r="2.6"/><circle cx="60" cy="55" r="2.6"/>
    <circle cx="50" cy="66" r="6" fill="var(--red)"/>
    <path d="M38 74q12 12 24 0" stroke="${P}" stroke-width="4" fill="none" stroke-linecap="round"/>`,

  bird: `<path d="M28 78h50l-7 16H35z"/><circle cx="50" cy="48" r="25"/>
    <path d="M74 46l20 6-20 8z"/>
    <circle cx="55" cy="42" r="6.5" fill="${P}"/><circle cx="56" cy="43" r="2.8"/>
    <path d="M32 52c-11 6-15 15-8 21 7 6 17 2 19-6" fill="${P}" opacity=".55"/>`,

  dragon: `<path d="M50 2c9 12 13 18 13 24 0 8-6 14-13 14s-13-6-13-14c0-6 4-12 13-24z" fill="var(--red)"/>
    <path d="M22 50c0-16 12-28 28-28s28 12 28 28c0 10-6 19-15 23l5 12-18-9-18 9 5-12c-9-4-15-13-15-23z"/>
    <circle cx="40" cy="48" r="6" fill="${P}"/><circle cx="60" cy="48" r="6" fill="${P}"/>
    <circle cx="41" cy="49" r="2.6"/><circle cx="61" cy="49" r="2.6"/>`,

  bee: `<ellipse cx="24" cy="34" rx="17" ry="9" transform="rotate(-28 24 34)" fill="${P}" stroke="currentColor" stroke-width="4"/>
    <ellipse cx="76" cy="34" rx="17" ry="9" transform="rotate(28 76 34)" fill="${P}" stroke="currentColor" stroke-width="4"/>
    <ellipse cx="50" cy="60" rx="30" ry="25"/>
    <path d="M30 48v26M45 41v40M62 41v40M74 50v22" stroke="${P}" stroke-width="5"/>
    <path d="M42 40l-6-13M58 40l6-13" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="34" cy="25" r="4.5"/><circle cx="66" cy="25" r="4.5"/>
    <circle cx="40" cy="55" r="5.5" fill="${P}"/><circle cx="60" cy="55" r="5.5" fill="${P}"/>
    <circle cx="41" cy="56" r="2.4"/><circle cx="61" cy="56" r="2.4"/>`,

  mermaid: `<path d="M50 8c18 0 28 14 28 30 0 24-12 44-28 44S22 62 22 40c0-16 10-32 28-32z"/>
    <circle cx="41" cy="38" r="6.5" fill="${P}"/><circle cx="59" cy="38" r="6.5" fill="${P}"/>
    <circle cx="42" cy="39" r="2.8"/><circle cx="60" cy="39" r="2.8"/>
    <path d="M36 54q14 13 28 0" stroke="${P}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M34 86c-6 8 2 14 16 14s22-6 16-14z"/>`,

  pirate: `<circle cx="50" cy="20" r="10" fill="none" stroke="currentColor" stroke-width="7"/>
    <path d="M50 30v54M26 56h48" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>
    <path d="M22 58c0 21 12 32 28 32s28-11 28-32" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>`,

  robot: `<rect x="24" y="30" width="52" height="44" rx="7"/>
    <path d="M50 30V16" stroke="currentColor" stroke-width="6"/><circle cx="50" cy="11" r="6"/>
    <path d="M24 44H10M76 44h14" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>
    <circle cx="38" cy="47" r="7" fill="${P}"/><circle cx="62" cy="47" r="7" fill="${P}"/>
    <circle cx="39" cy="48" r="3"/><circle cx="63" cy="48" r="3"/>
    <rect x="34" y="60" width="32" height="7" rx="3.5" fill="${P}"/>`,

  rat: `<circle cx="28" cy="30" r="14"/><circle cx="72" cy="30" r="14"/>
    <circle cx="28" cy="31" r="7" fill="${P}"/><circle cx="72" cy="31" r="7" fill="${P}"/>
    <circle cx="50" cy="58" r="27"/>
    <circle cx="41" cy="52" r="6" fill="${P}"/><circle cx="59" cy="52" r="6" fill="${P}"/>
    <circle cx="42" cy="53" r="2.6"/><circle cx="60" cy="53" r="2.6"/>
    <circle cx="50" cy="70" r="6" fill="var(--pink)"/>
    <path d="M50 78v6M40 79l-11 7M60 79l11 7" stroke="${P}" stroke-width="3" fill="none" stroke-linecap="round"/>`,

  actress: `<rect x="10" y="12" width="80" height="76" rx="6"/>
    <path d="M10 12c12 8 10 24 16 32 7 9 5 24 14 32H10z" fill="${P}"/>
    <path d="M90 12c-12 8-10 24-16 32-7 9-5 24-14 32h30z" fill="${P}"/>
    <path d="M50 28l7 15 17 2-12 12 3 17-15-8-15 8 3-17-12-12 17-2z" fill="var(--red)"/>`,

  train: `<circle cx="80" cy="12" r="9" fill="${P}"/><circle cx="94" cy="6" r="6" fill="${P}"/>
    <rect x="58" y="22" width="20" height="22" rx="4"/>
    <path d="M72 46l22-8v14l-22 6z"/>
    <rect x="14" y="44" width="58" height="32" rx="6"/>
    <circle cx="30" cy="84" r="9" fill="${P}"/><circle cx="30" cy="84" r="3.5"/>
    <circle cx="64" cy="84" r="9" fill="${P}"/><circle cx="64" cy="84" r="3.5"/>`,

  glasses: `<path d="M8 40h20v30a9 9 0 01-9 9h-2a9 9 0 01-9-9z"/>
    <path d="M28 46c9 0 9 13 0 13" fill="none" stroke="currentColor" stroke-width="5"/>
    <path d="M40 40h20v30a9 9 0 01-9 9h-2a9 9 0 01-9-9z"/>
    <path d="M60 46c9 0 9 13 0 13" fill="none" stroke="currentColor" stroke-width="5"/>
    <path d="M72 40h20v30a9 9 0 01-9 9h-2a9 9 0 01-9-9z"/>
    <path d="M92 46c9 0 9 13 0 13" fill="none" stroke="currentColor" stroke-width="5"/>
    <circle cx="45" cy="56" r="3" fill="${P}"/><circle cx="55" cy="56" r="3" fill="${P}"/>
    <path d="M46 66q4 4 8 0" stroke="${P}" stroke-width="3" fill="none"/>`,

  cards: `<rect x="18" y="20" width="42" height="62" rx="6" transform="rotate(-12 39 51)" fill="${P}"/>
    <rect x="44" y="24" width="42" height="62" rx="6" transform="rotate(10 65 55)"/>
    <path d="M65 40l7 11-7 11-7-11z" fill="${P}"/>`,

  cigar: `<g transform="rotate(-10 50 60)">
    <rect x="12" y="50" width="68" height="24" rx="12"/>
    <path d="M24 56h36" stroke="${P}" stroke-width="6"/>
    <circle cx="22" cy="62" r="4" fill="${P}" opacity=".0"/></g>
    <path d="M78 46c10-8 14-18 8-26" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
    <circle cx="88" cy="14" r="8" fill="${P}"/>`,

  domino: `<rect x="56" y="28" width="34" height="44" rx="8" transform="rotate(16 73 50)" fill="${P}" opacity=".55"/>
    <rect x="20" y="12" width="36" height="76" rx="9" fill="${P}"/>
    <path d="M20 50h36" stroke="currentColor" stroke-width="5"/>
    <circle cx="30" cy="31" r="6"/><circle cx="46" cy="31" r="6"/>
    <circle cx="38" cy="69" r="6"/>`,

  rabbit: `<path d="M32 50c-5-26-3-42 6-42s11 10 10 26z"/>
    <path d="M68 50c5-26 3-42-6-42s-11 10-10 26z"/>
    <circle cx="50" cy="66" r="26"/>
    <circle cx="41" cy="60" r="6" fill="${P}"/><circle cx="59" cy="60" r="6" fill="${P}"/>
    <circle cx="42" cy="61" r="2.6"/><circle cx="60" cy="61" r="2.6"/>
    <path d="M50 72l-5 5h10z" fill="var(--pink)"/>
    <path d="M50 82v6M40 82l-10 5M60 82l10 5" stroke="${P}" stroke-width="3" fill="none" stroke-linecap="round"/>`,

  horse: `<path d="M34 94c-11-24-9-50 5-62 9-8 19-8 25-1l14 12-12 5 4 12-11 2 2 32z"/>
    <path d="M60 22l12-10" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
    <circle cx="50" cy="44" r="5.5" fill="${P}"/>
    <path d="M30 62c-6 6-8 14-6 20" stroke="${P}" stroke-width="4" fill="none"/>`,

  ballerina: `<circle cx="50" cy="22" r="11"/>
    <path d="M50 34L26 78h48z"/>
    <path d="M40 78l-9 18M60 78l9 18" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
    <path d="M38 42c-16 6-22 18-18 30" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
    <path d="M62 42c16 6 22 18 18 30" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
    <path d="M30 78h40" stroke="${P}" stroke-width="4"/>`,

  eightball: `<circle cx="50" cy="54" r="38"/>
    <circle cx="42" cy="42" r="13" fill="${P}"/><circle cx="58" cy="66" r="13" fill="${P}"/>`,

  monkey: `<ellipse cx="12" cy="78" rx="17" ry="5" transform="rotate(-22 12 78)" fill="${P}" stroke="currentColor" stroke-width="4"/>
    <ellipse cx="88" cy="78" rx="17" ry="5" transform="rotate(22 88 78)" fill="${P}" stroke="currentColor" stroke-width="4"/>
    <circle cx="32" cy="34" r="13"/><circle cx="68" cy="34" r="13"/>
    <circle cx="50" cy="54" r="27"/>
    <ellipse cx="50" cy="72" rx="19" ry="14" fill="${P}"/>
    <circle cx="40" cy="46" r="6.5" fill="${P}"/><circle cx="60" cy="46" r="6.5" fill="${P}"/>
    <circle cx="41" cy="47" r="2.8"/><circle cx="61" cy="47" r="2.8"/><circle cx="50" cy="70" r="4"/>`,

  kingdice: `<rect x="30" y="4" width="40" height="30" rx="4"/>
    <rect x="32" y="22" width="36" height="8" fill="var(--red)"/>
    <rect x="20" y="34" width="60" height="11" rx="4"/>
    <rect x="28" y="50" width="44" height="44" rx="9" fill="${P}"/>
    <circle cx="40" cy="62" r="6"/><circle cx="50" cy="72" r="6"/><circle cx="60" cy="82" r="6"/>`,

  devil: `<path d="M28 36c-7-16-2-26 5-26s11 8 9 20z"/><path d="M72 36c7-16 2-26-5-26s-11 8-9 20z"/>
    <path d="M50 22c20 0 32 14 32 30 0 16-14 28-32 28s-32-12-32-28c0-16 12-30 32-30z"/>
    <circle cx="40" cy="46" r="6.5" fill="${P}"/><circle cx="60" cy="46" r="6.5" fill="${P}"/>
    <path d="M34 66q16 14 32 0" stroke="${P}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M50 78c-9 0-13-8-11-15 7 5 15 5 22 0 2 7-2 15-11 15z"/>`,

  gnome: `<path d="M50 6l32 46H18z"/><circle cx="50" cy="64" r="21"/>
    <path d="M28 78c0 15 9 21 22 21s22-6 22-21z"/>
    <circle cx="42" cy="60" r="5" fill="${P}"/><circle cx="58" cy="60" r="5" fill="${P}"/>
    <circle cx="43" cy="61" r="2.2"/><circle cx="59" cy="61" r="2.2"/>`,

  jug: `<path d="M40 12h20v12H40z"/>
    <path d="M28 24h44c9 0 13 11 11 23-3 19-11 36-33 36S20 66 17 47c-2-12 2-23 11-23z"/>
    <circle cx="38" cy="44" r="5" fill="${P}"/><circle cx="62" cy="44" r="5" fill="${P}"/>
    <path d="M38 60l24 20M62 60L38 80" stroke="${P}" stroke-width="6" stroke-linecap="round"/>`,

  snow: `<g stroke="currentColor" stroke-width="7" stroke-linecap="round">
    <path d="M50 10v80M14 30l72 40M86 30L14 70"/></g>
    <g stroke="currentColor" stroke-width="6" stroke-linecap="round">
    <path d="M50 24l-12-10M50 24l12-10M50 76l-12 10M50 76l12 10"/></g>
    <circle cx="50" cy="50" r="9" fill="${P}"/>`,

  western: `<path d="M10 58c0-25 18-44 40-44s40 19 40 44z"/><path d="M2 58h96v11H2z"/>
    <path d="M50 72l7 12 14 2-10 10 2 14-13-7-13 7 2-14-10-10 14-2z" fill="var(--red)"/>`,

  plane: `<rect x="14" y="40" width="72" height="18" rx="9"/>
    <path d="M28 40l6-24h14l-4 24z" fill="${P}"/><path d="M62 40l6-24h14l-4 24z" fill="${P}"/>
    <path d="M6 60h88v11H6z" fill="${P}"/>
    <circle cx="50" cy="24" r="8" fill="${P}"/>`,

  chef: `<path d="M28 46c0-17 9-28 22-28s22 11 22 28z"/><rect x="24" y="44" width="52" height="13" rx="4"/>
    <path d="M32 60h36l-6 32H38z"/>
    <circle cx="42" cy="72" r="3.4" fill="${P}"/><circle cx="50" cy="80" r="3.4" fill="${P}"/><circle cx="58" cy="72" r="3.4" fill="${P}"/>`,

  angel: `<ellipse cx="32" cy="22" rx="18" ry="6.5" fill="none" stroke="currentColor" stroke-width="6"/>
    <path d="M30 38c-17-4-28 7-28 24 13 4 24 0 30-9z"/>
    <path d="M72 22v54" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>
    <path d="M58 30v15M72 26v15M86 30v15" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>`,

  pawn: `<circle cx="50" cy="24" r="13"/><path d="M36 42c0 8 6 11 8 20h12c2-9 8-12 8-20z"/>
    <rect x="32" y="70" width="36" height="12" rx="4"/><path d="M28 84h44l-5 12H33z"/>`,

  knight: `<path d="M26 90c-2-25 4-42 17-50 8-6 12-16 14-26l12 6-8 13 8 8-10 12c4 11 4 23 2 37z"/>
    <circle cx="46" cy="40" r="4.5" fill="${P}"/>
    <path d="M54 22c7-6 11-3 13 2" stroke="${P}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="26" y="88" width="48" height="8" rx="3"/>`,

  bishop: `<path d="M50 10c12 9 19 19 19 29 0 10-8 17-19 17s-19-7-19-17c0-10 7-20 19-29z"/>
    <path d="M50 26l9 13-9 9" fill="${P}"/><rect x="33" y="58" width="34" height="11" rx="4"/>
    <path d="M28 70h44l-6 18H34z"/>`,

  rook: `<path d="M20 16h60v15l-13 8v23H33V39l-13-8z"/><rect x="27" y="62" width="46" height="13" rx="4"/>
    <path d="M22 76h56l-7 16H29z"/>`,

  queen: `<path d="M20 32l10-20 11 15 9-22 9 22 11-15 10 20z"/><rect x="25" y="32" width="50" height="11" rx="4"/>
    <path d="M30 46c0 9 6 13 8 24h24c2-11 8-15 8-24z"/>
    <rect x="27" y="72" width="46" height="13" rx="4"/>
    <circle cx="38" cy="26" r="4" fill="${P}"/><circle cx="62" cy="26" r="4" fill="${P}"/>`
};

const svgOf = (key) =>
  `<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${MOTIFS[key] || ''}</svg>`;

/* 游戏原图（assets/bosses/_manifest.json 生成 boss-images.js） */
const IMG = window.BOSS_IMAGES || {};
const imgTag = (b, cls) => {
  const src = IMG[b.id];
  if (!src) return '';
  return `<img class="${cls}" src="${src}" alt="${esc(b.cn)} ${esc(b.en)} 游戏内形象" loading="lazy"
    onload="if(this.naturalWidth&&this.naturalWidth/this.naturalHeight>1.6)this.classList.add('wide')"
    onerror="this.classList.add('is-broken')">`;
};
const shotOf = (b, cls) => imgTag(b, cls) + `<span class="emblem fallback">${svgOf(b.motif)}</span>`;

/* ---------- 工具 ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const stars = (n) => '★★★★★'.slice(0, n) + `<span class="off">${'☆☆☆☆☆'.slice(0, 5 - n)}</span>`;
const pips = (n) => {
  let out = '<span class="pips-label">阶段</span>';
  for (let i = 0; i < 5; i++) out += `<span class="pip${i < n ? ' on' : ''}"></span>`;
  return out;
};

let currentFilter = 'all';
let currentQuery = '';
let visible = [];
let modalIndex = 0;

const matches = (b) => {
  if (currentFilter !== 'all' && b.group !== currentFilter) return false;
  if (!currentQuery) return true;
  const q = currentQuery.toLowerCase();
  return [b.cn, b.en, b.levelEn, b.levelCn, b.tagline, ISLES[b.group].name]
    .join(' ').toLowerCase().includes(q);
};

/* ---------- 渲染卡片 ---------- */
function cardHTML(b, idx) {
  const isle = ISLES[b.group];
  return `
    <article class="card" style="--accent:${b.accent}" data-id="${b.id}" role="button" tabindex="0"
             aria-label="${esc(b.cn)} ${esc(b.en)} 详情">
      <span class="badge">${esc(isle.short)}</span>
      <div class="card-shot">${shotOf(b, 'card-img')}</div>
      <div class="card-body">
        <div class="card-top">
          <span class="card-names">
          <span class="card-idx">No.${String(idx + 1).padStart(2, '0')} · ${b.phases} PHASE${b.phases > 1 ? 'S' : ''}</span>
          <span class="card-cn">${esc(b.cn)}</span>
          <span class="card-en">${esc(b.en.toUpperCase())}</span>
        </span>
      </div>
      <p class="card-tagline">${esc(b.tagline)}</p>
      <div class="card-level">关卡 <b>${esc(b.levelEn)}</b> · ${esc(b.levelCn)}</div>
      <div class="card-meta">
        <span class="pips">${pips(b.phases)}</span>
        <span class="stars">${stars(b.difficulty)}</span>
      </div>
      <div class="card-more">查看详情 →</div>
      </div>
    </article>`;
}

function render() {
  visible = BOSSES.filter(matches);
  const grid = $('#grid');
  grid.innerHTML = visible.map((b) => cardHTML(b, BOSSES.indexOf(b))).join('');
  $('#empty').hidden = visible.length > 0;
  const label = currentFilter === 'all' ? '全部区域' : ISLES[currentFilter].name;
  $('#resultLine').textContent =
    `当前显示：${label} · 共 ${visible.length} 位 BOSS${currentQuery ? `（关键词「${currentQuery}」）` : ''}`;
  $$('.chip').forEach((c) => c.classList.toggle('is-on', c.dataset.filter === currentFilter));
}

/* ---------- 详情弹层 ---------- */
function modalHTML(b) {
  const isle = ISLES[b.group];
  const i = visible.findIndex((x) => x.id === b.id);
  return `
    <div class="m-head" style="--accent:${b.accent}">
      <div class="m-shot">${shotOf(b, 'm-img')}</div>
      <div class="m-title">
        <h3 id="mTitle">${esc(b.cn)}</h3>
        <div class="en">${esc(b.en.toUpperCase())}</div>
        <div class="tag">${esc(b.tagline)}</div>
        <div class="m-facts">
          <span class="fact"><i>区域</i>${esc(isle.name)}</span>
          <span class="fact"><i>阶段</i>${b.phases} 阶段（常规模式）</span>
          <span class="fact"><i>难度</i>${'★'.repeat(b.difficulty)}${'☆'.repeat(5 - b.difficulty)}</span>
          <span class="fact"><i>关卡</i>${esc(b.levelEn)} · ${esc(b.levelCn)}</span>
        </div>
      </div>
    </div>
    <div class="m-body">
      <p class="m-intro">${esc(b.intro)}</p>

      <div class="m-sec">
        <h4>招牌招式</h4>
        <ul class="m-list">${b.attacks.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
      </div>

      <div class="m-sec">
        <h4>可格挡（粉色）</h4>
        <div class="chips">${b.parries.map((p) => `<span class="chip-pink">✧ ${esc(p)}</span>`).join('')}</div>
      </div>

      <div class="m-sec">
        <h4>打法要点</h4>
        <ol class="m-list">${b.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>
      </div>

      <div class="m-sec">
        <h4>推荐配置</h4>
        <div class="m-loadout"><span class="badge-l">LOADOUT</span> ${esc(b.loadout)}</div>
      </div>
    </div>`;
}

const modal = $('#modal');
function openModal(id) {
  const b = BOSSES.find((x) => x.id === id);
  if (!b) return;
  modalIndex = visible.findIndex((x) => x.id === id);
  if (modalIndex < 0) modalIndex = 0;
  paintModal();
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  $('.modal-panel').scrollTop = 0;
  $('.modal-close').focus();
}
function paintModal() {
  const b = visible[modalIndex];
  if (!b) return;
  $('#modalBody').innerHTML = modalHTML(b);
  $('#modalIndex').textContent = `${modalIndex + 1} / ${visible.length}`;
  $('#prevBtn').disabled = modalIndex === 0;
  $('#nextBtn').disabled = modalIndex === visible.length - 1;
}
function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}
function step(d) {
  const n = modalIndex + d;
  if (n < 0 || n >= visible.length) return;
  modalIndex = n;
  paintModal();
  $('.modal-panel').scrollTop = 0;
}

/* ---------- 事件 ---------- */
$('#grid').addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (card) openModal(card.dataset.id);
});
$('#grid').addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const card = e.target.closest('.card');
  if (card) { e.preventDefault(); openModal(card.dataset.id); }
});
$('#filters').addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  currentFilter = chip.dataset.filter;
  render();
});
$$('.nav-links a').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    currentFilter = a.dataset.filter;
    render();
    $('#roster').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
$('#search').addEventListener('input', (e) => {
  currentQuery = e.target.value.trim();
  render();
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
  const dur = 1100;
  const t0 = performance.now();
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { countUp(en.target); io.unobserve(en.target); }
  });
}, { threshold: 0.4 });
$$('[data-count]').forEach((el) => io.observe(el));

/* ---------- 初始化 ---------- */
render();
