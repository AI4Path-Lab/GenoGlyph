// GenoGlyph shared JS v2

const PAGES = [
  {href:'index.html', label:'Home', id:'home'},
  {href:'results.html', label:'Results', id:'results'},
  {href:'survival.html', label:'Survival', id:'survival'},
  {href:'pathways.html', label:'Pathways', id:'pathways'},
];

function renderHeader(active) {
  const nav = PAGES.map(p => {
    const isActive = p.id === active;
    return `<a href="${p.href}" class="nav-link${isActive?' nav-active':''}">${p.label}</a>`;
  }).join('');
  document.getElementById('site-header').innerHTML = `
    <div class="header-inner">
      <a href="index.html" class="logo-link">
        <span class="logo-geno">Geno</span><span class="logo-glyph">Glyph</span>
      </a>
      <nav class="main-nav">${nav}</nav>
      <a href="https://u.osu.edu/niazilab/" target="_blank" class="btn-paper">AI4Path Lab ↗</a>
    </div>`;
}

function renderFooter() {
  document.getElementById('site-footer').innerHTML = `
    <div class="footer-inner">
      <p>GenoGlyph · <a href="https://u.osu.edu/niazilab/" target="_blank" style="color:var(--scarlet)">AI4Path Lab</a> · Department of Pathology, The Ohio State University</p>
      <p class="footer-sub">Supported by NIH/NCI R01 CA276301 · Pelotonia IRP CC13702 · Ohio Supercomputer Center · OSU Comprehensive Cancer Center</p>
      <p class="footer-sub" style="margin-top:.3rem">The content is solely the responsibility of the authors and does not necessarily represent the official views of NCI or NIH.</p>
    </div>`;
}

// Animated counters
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const dur = 1800;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now-start)/dur, 1);
      const e = 1 - Math.pow(1-p, 3);
      el.textContent = Math.round(e*target).toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

// Scroll reveal
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('revealed'); obs.unobserve(e.target); }});
  }, {threshold:.08});
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// Tab switcher
function initTabs(barSel, panelSel) {
  const tabs = document.querySelectorAll(barSel + ' .tab');
  const panels = document.querySelectorAll(panelSel);
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.remove('active'));
    panels.forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    const id = t.dataset.panel;
    const panel = document.getElementById(id);
    if (panel) panel.classList.add('active');
  }));
}

// Star → color class
function sigClass(s) {
  return (s && s !== 'ns') ? 'sig' : 'ns';
}

document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  const ss = document.getElementById('stats-section');
  if (ss) {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting){ animateCounters(); obs.disconnect(); }}, {threshold:.3});
    obs.observe(ss);
  }
});
