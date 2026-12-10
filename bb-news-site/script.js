const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    toggle.textContent = open ? '✕' : '☰';
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    toggle.textContent = '☰';
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
// Add only fixtures verified by BB NEWS. Never render fictional scores or dates.
const fixtures = { upcoming: [], results: [] };
const target = document.getElementById('fixture-row');
function showFixtures(view) {
  document.querySelectorAll('[data-fixture-view]').forEach((btn) => {
    const active = btn.dataset.fixtureView === view;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  if (!target) return;
  target.replaceChildren();
  if (!fixtures[view]?.length) {
    const card = document.createElement('div'); card.className = 'fixture-placeholder';
    const symbol = document.createElement('div'); symbol.className = 'fixture-placeholder-icon'; symbol.textContent = view === 'upcoming' ? '◷' : '✓';
    const body = document.createElement('div');
    const heading = document.createElement('strong'); heading.textContent = view === 'upcoming' ? 'No confirmed fixtures yet' : 'No verified results added yet';
    const p = document.createElement('p'); p.textContent = view === 'upcoming' ? 'When BB NEWS confirms a match broadcast, it can appear here with its date, teams and stream link.' : 'Verified scores and match information will appear here once they are added to the site.';
    body.append(heading,p); card.append(symbol,body); target.append(card);
  }
}
document.querySelectorAll('[data-fixture-view]').forEach(btn => btn.addEventListener('click', () => showFixtures(btn.dataset.fixtureView)));
showFixtures('upcoming');
