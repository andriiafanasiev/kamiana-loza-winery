import './style.css';
import { wines, types, uah } from './data.js';
import { bottle } from './bottle.js';
import { initCartUI, FREE_DELIVERY } from './cart.js';
import { initMotion, gsap, reduced } from './lib/motion.js';
import { initUI } from './lib/ui.js';

const grid = document.querySelector('#shop-grid');
const chips = document.querySelector('#shop-types');
const sort = document.querySelector('#shop-sort');
const count = document.querySelector('#shop-count');
let type = new URLSearchParams(location.search).get('type') || 'all';

chips.innerHTML = types.map((t) => `<button type="button" class="chip" data-type="${t.id}">${t.name}</button>`).join('');

const sorters = {
  featured: (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  year: (a, b) => a.year - b.year,
};

function render() {
  chips.querySelectorAll('[data-type]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === type)));
  const list = wines.filter((w) => type === 'all' || w.type === type).sort(sorters[sort.value]);
  count.textContent = `${list.length} ${list.length === 1 ? 'вино' : list.length < 5 ? 'вина' : 'вин'}`;
  grid.innerHTML = list
    .map(
      (w) => `
    <article class="bottle-card flex flex-col rounded-3xl bg-moss p-4 sm:p-6">
      <div class="grid place-items-center rounded-2xl bg-olive/60 py-8">${bottle(w, { size: 'h-52 w-auto drop-shadow-[0_24px_24px_rgba(0,0,0,.45)] sm:h-64' })}</div>
      <p class="mt-5 text-xs text-gold sm:text-sm">${w.style}, ${w.abv}</p>
      <h2 class="display mt-1 text-2xl sm:text-3xl">${w.name} ${w.year}</h2>
      <p class="mt-2 hidden grow text-sm leading-relaxed text-chalk/65 sm:block">${w.notes}</p>
      <div class="mt-4 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-lg font-medium">${uah(w.price)}</p>
        <button type="button" data-add="${w.id}" class="rounded-full border border-gold px-4 py-2.5 text-sm text-gold transition-colors hover:bg-gold hover:text-olive">Додати в кошик</button>
      </div>
    </article>`,
    )
    .join('');
  if (!reduced) gsap.from(grid.children, { y: 30, opacity: 0, duration: 0.7, stagger: 0.04, ease: 'expo.out' });
}

chips.addEventListener('click', (e) => {
  const b = e.target.closest('[data-type]');
  if (!b) return;
  type = b.dataset.type;
  history.replaceState(null, '', type === 'all' ? location.pathname : `?type=${type}`);
  render();
});
sort.addEventListener('change', render);
document.querySelector('#free-limit').textContent = uah(FREE_DELIVERY);

render();
initUI();
initMotion();
initCartUI();
