// The range: a pinned room where bottles slide past. The one in the middle sets the colour, the giant name and the card.
import { wines, uah } from './data.js';
import { bottle } from './bottle.js';
import { t, lang } from './lib/i18n.js';
import { ScrollTrigger, reduced } from './lib/motion.js';

const L = (en, uk) => (lang === 'uk' ? uk : en);

export function initRange() {
  const root = document.querySelector('[data-range]');
  const pin = root.querySelector('.range-pin');
  const line = root.querySelector('[data-line]');
  line.innerHTML = wines.map((w, i) => `<button type="button" class="slot" data-go="${i}" aria-label="${t(w.name)} ${w.year}" style="--i:${i}">${bottle(w, 560)}</button>`).join('');
  root.querySelector('[data-names]').innerHTML = wines.map((w) => { const words = t(w.name).split(' '); return `<span style="--n:${Math.max(...words.map((x) => x.length))}">${words.map((x) => `<i>${x}</i>`).join('')}</span>`; }).join('');
  root.querySelector('[data-cards]').innerHTML = wines
    .map(
      (w) => `<article class="card">
      <div><h3>${t(w.name)} ${w.year}</h3><p class="card-style">${t(w.style)}, ${w.abv}</p><p>${t(w.notes)}</p></div>
      <div class="card-buy"><p class="price">${uah(w.price)}</p><button type="button" class="btn btn-light" data-add="${w.id}">${L('Add to order', 'У кошик')}</button></div>
    </article>`,
    )
    .join('');
  const ticks = root.querySelector('[data-ticks]');
  ticks.innerHTML = wines.map((w, i) => `<button type="button" data-go="${i}" aria-label="${t(w.name)}"></button>`).join('');

  let now = -1;
  const names = root.querySelector('[data-names]').children;
  const cards = root.querySelector('[data-cards]').children;
  const go = (n) => {
    if (n === now) return;
    now = n;
    pin.style.setProperty('--bg', wines[n].bg);
    pin.style.setProperty('--glow', wines[n].tone);
    [names, cards, line.children, ticks.children].forEach((set) => [...set].forEach((el, i) => el.toggleAttribute('data-on', i === n)));
    [...cards].forEach((el, i) => (el.inert = i !== n));
  };
  // position runs 0..6, slots read it from --p
  const place = (p) => {
    pin.style.setProperty('--p', p.toFixed(4));
    [...line.children].forEach((el, i) => {
      const d = Math.min(3, Math.abs(i - p));
      el.style.setProperty('--d', d.toFixed(3));
      el.style.visibility = d > 2.4 ? 'hidden' : '';
    });
  };
  go(0);
  place(0);

  if (reduced) {
    root.classList.add('is-static');
    root.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) { go(+b.dataset.go); place(+b.dataset.go); } });
    return;
  }

  const last = wines.length - 1;
  // each bottle holds the centre for a moment, then hands over
  const hold = (x) => { const i = Math.floor(x); const f = x - i; const k = Math.min(1, Math.max(0, (f - 0.22) / 0.56)); return i + k * k * (3 - 2 * k); };
  const st = ScrollTrigger.create({
    trigger: root, start: 'top top', end: 'bottom bottom',
    onUpdate: (self) => { const p = Math.min(last, hold(self.progress * last)); place(p); go(Math.round(p)); },
  });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]');
    if (b) window.scrollTo({ top: st.start + ((st.end - st.start) * +b.dataset.go) / last + 2, behavior: 'smooth' });
  });
}
