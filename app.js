// ============================================
// app.js
// المنطق والوظائف الرئيسية للتطبيق
// ============================================

// ═══════════════════════════════════════
// الثوابت والتحكم العام
const TC = { nuclear: "var(--d1)", military: "var(--d2)", economic: "var(--d4)", strategic: "var(--d3)" };
const TL = { nuclear: "نووي ☢", military: "عسكري ⚡", economic: "اقتصادي ◈", strategic: "استراتيجي ◎" };
const BS = {
  nuclear: "background:rgba(255,26,26,.12);border:1px solid var(--d1);color:var(--d1);",
  military: "background:rgba(255,102,0,.12);border:1px solid var(--d2);color:var(--d2);",
  economic: "background:rgba(0,204,255,.12);border:1px solid var(--d4);color:var(--d4);",
  strategic: "background:rgba(255,204,0,.12);border:1px solid var(--d3);color:var(--d3);"
};

let cf = 'all', aid = null;
const mob = () => window.innerWidth <= 700;

// ============================================
// رسم النقاط على الخريطة
function rp() {
  document.querySelectorAll('.cn').forEach(n => n.remove());
  const w = document.getElementById('sw');
  const sx = w.offsetWidth / 272, sy = w.offsetHeight / 544;
  CITIES.forEach(c => {
    const vis = cf === 'all' || cf === c.type;
    const col = TC[c.type];
    const sz = c.danger === 5 ? 17 : c.danger === 4 ? 14 : 12;
    const n = document.createElement('div');
    n.className = 'cn' + (vis ? '' : ' dm') + (c.id === aid ? ' ac' : '');
    n.id = 'p-' + c.id;
    n.style.cssText = `left:${c.x * sx}px;top:${c.y * sy}px;`;
    n.innerHTML = `<div class="ciw"><div class="cpr" style="width:${sz}px;height:${sz}px;border:2px solid ${col};"></div><div class="ci" style="width:${sz}px;height:${sz}px;background:rgba(0,0,0,.78);color:${col};font-size:${Math.round(sz * .62)}px;box-shadow:0 0 ${sz}px ${col}55,0 0 ${sz * 2}px ${col}22;">${c.icon}</div></div><div class="clb">${c.name}</div>`;
    n.addEventListener('click', e => { e.stopPropagation(); op(c.id); });
    w.appendChild(n);
  });
}

// ============================================
// بناء HTML للوحة الجانبية
function bh(city) {
  const col = TC[city.type];
  const dots = Array.from({ length: 5 }, (_, i) => {
    const l = i < city.danger;
    return `<div class="dd${l ? ' lt' : ''}" style="${l ? `background:${col};color:${col};box-shadow:0 0 5px ${col};` : ''}"></div>`;
  }).join('');
  const assets = city.assets.map((a, i) => `
    <div class="asi" id="asi-${city.id}-${i}" onclick="ta('${city.id}',${i})">
      <div class="ai-icon">${a.icon}</div>
      <div class="ai-main">
        <div class="ai-name">${a.name}</div>
        <div class="ai-sub">${a.sub}</div>
        <div class="ai-detail">${a.detail}</div>
      </div>
      <div class="ai-arr">▼</div>
    </div>`).join('');

  // Social/political section
  const socialHTML = city.social ? `
    <div class="st">التحليل الاجتماعي والسياسي</div>
    <div class="social-block">
      <div class="social-card">
        <div class="social-header" id="sh-${city.id}" onclick="toggleSocial('${city.id}')">
          <div class="sh-icon">🧩</div>
          <div class="sh-title">${city.social.title}</div>
          <div class="sh-arr">▼</div>
        </div>
        <div class="social-body" id="sb-${city.id}">
          <div class="social-text">${city.social.body}</div>
          <div class="tension-block">
            <div class="tension-label">⚠ ${city.social.tension}</div>
            <div class="tension-text">${city.social.tensionText}</div>
          </div>
          ${city.social.companies && city.social.companies.length ? `
          <div class="companies-row">
            ${city.social.companies.map(c => `<span class="co-chip">◈ ${c}</span>`).join('')}
          </div>` : ''}
        </div>
      </div>
    </div>` : '';

  return `
    <div class="ph">
      <div class="tr"><div class="pci" style="color:${col};">${city.icon}</div><div class="pb2" style="${BS[city.type]}">${TL[city.type]}</div></div>
      <div class="pn">${city.name}</div>
      <div class="pe">${city.en}</div>
      <div class="dbar"><div class="dlb">THREAT LEVEL</div><div class="dds">${dots}</div></div>
    </div>
    <div class="pbd">
      <div class="st">STRATEGIC OVERVIEW</div>
      <div class="pdesc">${city.desc}</div>
      <div class="st">KEY ASSETS — اضغط لمزيد من التفاصيل</div>
      <div class="asl">${assets}</div>
      ${socialHTML}
      <div class="st">INTEL DATA</div>
      <div class="sg">${city.stats.map(s => `<div class="sc"><div class="sv">${s.v}</div><div class="sl">${s.l}</div></div>`).join('')}</div>
      ${city.research && city.research.length ? `
      <div class="st">🔍 تقارير بحثية استخباراتية</div>
      <div class="rt-section">
        ${city.research.map((r, i) => `
        <div class="rt-card">
          <div class="rt-header" id="rth-${city.id}-${i}" onclick="toggleRT('${city.id}',${i})">
            <div class="rt-num">0${i + 1}</div>
            <div class="rt-title">${r.title}</div>
            <div class="rt-arr">▼</div>
          </div>
          <div class="rt-body" id="rtb-${city.id}-${i}">
            <div class="rt-text">${r.text}</div>
            ${r.sources && r.sources.length ? `
            <div class="rt-sources">
              ${r.sources.map(s => `
              <div class="rt-source">
                <div class="rt-source-icon">🔗</div>
                <div class="rt-source-text">
                  <div class="rt-source-name">${s.name}</div>
                  <a class="rt-source-url" href="${s.url}" target="_blank" rel="noopener">${s.url}</a>
                </div>
              </div>`).join('')}
            </div>` : ''}
          </div>
        </div>`).join('')}
      </div>` : ''}
    </div>`;
}

// ============================================
// فتح وإغلاق الأقسام البحثية
function toggleRT(cid, idx) {
  const hdr = document.getElementById(`rth-${cid}-${idx}`);
  const body = document.getElementById(`rtb-${cid}-${idx}`);
  if (!hdr || !body) return;
  const open = body.classList.contains('vis');
  body.classList.toggle('vis', !open);
  hdr.classList.toggle('open', !open);
}

function toggleSocial(id) {
  const hdr = document.getElementById('sh-' + id);
  const body = document.getElementById('sb-' + id);
  if (!hdr || !body) return;
  const open = body.classList.contains('vis');
  body.classList.toggle('vis', !open);
  hdr.classList.toggle('open', !open);
}

function ta(cid, idx) {
  const el = document.getElementById(`asi-${cid}-${idx}`);
  if (!el) return;
  const isOpen = el.classList.contains('exp');
  document.querySelectorAll('.asi').forEach(a => a.classList.remove('exp'));
  if (!isOpen) el.classList.add('exp');
}

// ============================================
// فتح لوحة المدينة
function op(id) {
  const city = CITIES.find(c => c.id === id);
  if (!city) return;
  aid = id;
  const html = bh(city);
  if (mob()) {
    document.getElementById('bsc').innerHTML = html;
    document.getElementById('bs').classList.add('on');
    document.getElementById('ov').classList.add('on');
  } else {
    document.getElementById('spc').innerHTML = html;
    document.getElementById('sp').classList.add('on');
    document.getElementById('map').classList.add('po');
  }
  rp();
  document.querySelectorAll('.ctybtn').forEach(b => {
    const bid = b.id.replace('ctybtn-', '');
    const bc = CITIES.find(c => c.id === bid);
    if (!bc) return;
    b.classList.toggle('sel', bid === id);
    if (bid === id) {
      b.style.color = TC[bc.type];
      b.style.borderColor = TC[bc.type];
      b.style.background = 'rgba(0,0,0,.5)';
    } else {
      b.style.color = ''; b.style.borderColor = ''; b.style.background = '';
    }
  });
}

function cp() {
  aid = null;
  document.getElementById('sp').classList.remove('on');
  document.getElementById('map').classList.remove('po');
  document.getElementById('bs').classList.remove('on');
  document.getElementById('ov').classList.remove('on');
  rp();
}

// ============================================
// شريط المدن السريع
function renderCityBar(filter) {
  const bar = document.getElementById('ctybar');
  const map = document.getElementById('map');
  const cities = filter === 'all' ? CITIES : CITIES.filter(c => c.type === filter);

  if (!cities.length) { bar.classList.remove('vis'); map.classList.remove('bar-open'); return; }

  bar.innerHTML = '';
  const col = TC[filter] || 'var(--green)';

  cities.forEach(c => {
    const btn = document.createElement('div');
    btn.className = 'ctybtn' + (c.id === aid ? ' sel' : '');
    btn.id = 'ctybtn-' + c.id;
    btn.style.setProperty('--c', TC[c.type] || 'var(--green)');
    if (c.id === aid) { btn.style.color = TC[c.type]; btn.style.borderColor = TC[c.type]; btn.style.background = TC[c.type].replace('var(--', 'rgba(').replace(')', ',.12)'); }
    btn.innerHTML = `<span class="cty-icon">${c.icon}</span><span>${c.name}</span>`;
    btn.addEventListener('click', () => op(c.id));
    bar.appendChild(btn);
  });

  bar.classList.add('vis');
  map.classList.add('bar-open');
}

// ============================================
// التصفية حسب النوع
function sf(t, btn) {
  cf = t;
  document.querySelectorAll('.fb').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  cp();
  uc();
  renderCityBar(t);
}

// ============================================
// تحديث العداد
function uc() {
  const c = { nuclear: 0, military: 0, economic: 0, strategic: 0 };
  CITIES.forEach(x => c[x.type]++);
  const sh = cf === 'all' ? CITIES.length : CITIES.filter(x => x.type === cf).length;
  document.getElementById('cbox').innerHTML = `
    <div class="ci2">مُعروض <span class="cv" style="color:var(--green)">${sh}</span></div>
    <div class="ci2">نووي <span class="cv" style="color:var(--d1)">${c.nuclear}</span></div>
    <div class="ci2">عسكري <span class="cv" style="color:var(--d2)">${c.military}</span></div>
    <div class="ci2">اقتصادي <span class="cv" style="color:var(--d4)">${c.economic}</span></div>
    <div class="ci2">استراتيجي <span class="cv" style="color:var(--d3)">${c.strategic}</span></div>`;
}

// ============================================
// سحب الشريط السفلي (للجوال)
(function () {
  const sh = document.getElementById('bs');
  let sy = 0, dr = false;
  document.getElementById('bsh').addEventListener('touchstart', e => { dr = true; sy = e.touches[0].clientY; sh.style.transition = 'none'; }, { passive: true });
  document.addEventListener('touchmove', e => { if (!dr) return; const dy = e.touches[0].clientY - sy; if (dy > 0) sh.style.transform = `translateY(${dy}px)`; }, { passive: true });
  document.addEventListener('touchend', () => { if (!dr) return; dr = false; sh.style.transition = ''; const cur = parseInt(sh.style.transform.replace('translateY(', '')) || 0; if (cur > 80) { cp(); sh.style.transform = ''; } else sh.style.transform = ''; });
})();

// ============================================
// أحداث التحميل
document.getElementById('map').addEventListener('click', () => cp());
window.addEventListener('resize', () => rp());
window.addEventListener('load', () => setTimeout(() => { rp(); uc(); renderCityBar('all'); }, 60));