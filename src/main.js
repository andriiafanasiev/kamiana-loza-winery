import './style.css';
import { wines, types, tastings, img, uah } from './data.js';
import { bottle } from './bottle.js';
import { initCartUI } from './cart.js';
import { initMotion, gsap, reduced, horizontalScroll, cursor } from './lib/motion.js';
import { initUI } from './lib/ui.js';

// Collection: swipe row of bottles with a colour filter
const row = document.querySelector('#collection-track');
const filters = document.querySelector('#collection-filters');
filters.innerHTML = types.map((t) => `<button type="button" class="chip" data-type="${t.id}" aria-pressed="${t.id === 'all'}">${t.name}</button>`).join('');
const renderRow = (type) => {
  row.innerHTML = wines
    .filter((w) => type === 'all' || w.type === type)
    .map(
      (w) => `
    <button type="button" class="bottle-card group flex w-[46vw] max-w-[220px] flex-col items-center rounded-3xl bg-moss px-4 pb-6 pt-8 text-center sm:w-56" data-wine="${w.id}" data-cursor="Деталі">
      ${bottle(w, { size: 'h-64 w-auto drop-shadow-[0_30px_30px_rgba(0,0,0,.45)] md:h-80' })}
      <span class="display mt-6 block text-2xl">${w.name}</span>
      <span class="mt-1 block text-sm text-chalk/60">${w.style}, ${w.year}</span>
      <span class="mt-3 block font-medium text-gold">${uah(w.price)}</span>
    </button>`,
    )
    .join('');
  if (!reduced) gsap.from(row.children, { y: 40, opacity: 0, duration: 0.8, stagger: 0.05, ease: 'expo.out' });
};
filters.addEventListener('click', (e) => {
  const b = e.target.closest('[data-type]');
  if (!b) return;
  filters.querySelectorAll('[data-type]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  renderRow(b.dataset.type);
  row.scrollTo({ left: 0 });
});
renderRow('all');

// Wine sheet with tasting notes
const sheet = document.querySelector('#wine-sheet');
const sheetBody = sheet.querySelector('[data-sheet-body]');
let lastTrigger = null;
const openSheet = (w) => {
  sheetBody.innerHTML = `
    <div class="flex gap-5">
      <div class="w-20 shrink-0 md:w-24">${bottle(w, { size: 'w-full' })}</div>
      <div>
        <p class="text-sm text-gold">${w.style}</p>
        <h3 class="display mt-1 text-4xl">${w.name} ${w.year}</h3>
        <p class="mt-4 leading-relaxed text-chalk/80">${w.notes}</p>
      </div>
    </div>
    <dl class="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-chalk/10 pt-6 text-sm">
      <div><dt class="text-chalk/55">Міцність</dt><dd class="mt-1 text-base">${w.abv}</dd></div>
      <div><dt class="text-chalk/55">Подавати</dt><dd class="mt-1 text-base">${w.serve}</dd></div>
      <div><dt class="text-chalk/55">Витримка</dt><dd class="mt-1 text-base">${w.aging}</dd></div>
      <div><dt class="text-chalk/55">До столу</dt><dd class="mt-1 text-base">${w.pairing}</dd></div>
    </dl>
    <div class="mt-8 flex items-center justify-between gap-4">
      <p class="display text-4xl not-italic">${uah(w.price)}</p>
      <button type="button" data-add="${w.id}" class="rounded-full bg-gold px-6 py-3.5 font-medium text-olive">Додати в кошик</button>
    </div>`;
  sheet.classList.add('is-open');
  sheet.removeAttribute('inert');
  document.body.classList.add('drawer-open');
  sheet.querySelector('[data-sheet-close]').focus();
};
const closeSheet = () => {
  sheet.classList.remove('is-open');
  sheet.setAttribute('inert', '');
  document.body.classList.remove('drawer-open');
  lastTrigger?.focus();
};
sheet.setAttribute('inert', '');
row.addEventListener('click', (e) => {
  const b = e.target.closest('[data-wine]');
  if (!b) return;
  lastTrigger = b;
  openSheet(wines.find((w) => w.id === b.dataset.wine));
});
document.querySelectorAll('[data-sheet-close]').forEach((b) => b.addEventListener('click', closeSheet));
window.addEventListener('keydown', (e) => e.key === 'Escape' && sheet.classList.contains('is-open') && closeSheet());

// Tastings and booking
document.querySelector('#tasting-list').innerHTML = tastings
  .map(
    (t) => `
  <article class="grid gap-5 border-t border-chalk/15 py-8 md:grid-cols-12 md:items-center md:gap-8 md:py-10">
    <div class="overflow-hidden rounded-2xl md:col-span-3"><img src="${img(t.photo, 600, 450)}" alt="" loading="lazy" class="aspect-[4/3] w-full object-cover" /></div>
    <h3 class="display text-4xl md:col-span-3 md:text-5xl">${t.name}</h3>
    <p class="max-w-md text-chalk/75 md:col-span-4">${t.text} Триває ${t.time}.</p>
    <p class="text-xl md:col-span-2 md:text-right">${uah(t.price)}</p>
  </article>`,
  )
  .join('');

const format = document.querySelector('#format');
format.innerHTML = tastings.map((t) => `<option value="${t.id}" data-price="${t.price}">${t.name}, ${uah(t.price)} з особи</option>`).join('');
const guests = document.querySelector('#guests');
const total = document.querySelector('#total');
const updateTotal = () => {
  total.textContent = uah(Number(format.selectedOptions[0].dataset.price) * Number(guests.value));
};
document.querySelectorAll('[data-step]').forEach((b) =>
  b.addEventListener('click', () => {
    guests.value = Math.min(16, Math.max(1, Number(guests.value) + Number(b.dataset.step)));
    updateTotal();
  }),
);
format.addEventListener('change', updateTotal);
updateTotal();
document.querySelector('#visit-date').min = new Date().toISOString().slice(0, 10);

initUI();
initMotion();
initCartUI();
cursor();
horizontalScroll(document.querySelector('#year'), document.querySelector('#year-track'));

// Hero: frame opens up and the photo settles; headline lines are handled by data-split="load"
if (!reduced) {
  gsap.fromTo('.hero-frame', { clipPath: 'inset(10% 10% 10% 10% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1.8, ease: 'expo.inOut' });
  gsap.from('.hero-frame img', { scale: 1.35, duration: 2.6, ease: 'expo.out' });
  gsap.from('.hero-fade', { opacity: 0, y: 20, duration: 1, delay: 1.1, stagger: 0.1, ease: 'expo.out' });
  gsap.to('.hero-frame img', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } });
}
