import './style.css';
import { applyDict, langSwitch, t, lang } from './lib/i18n.js';
import { uk } from './uk.js';
import { wines, tastings, seasons, img, uah } from './data.js';
import { bottle } from './bottle.js';
import { initCartUI } from './cart.js';
import { initUI } from './lib/ui.js';
import { initMotion, gsap, reduced, horizontalScroll } from './lib/motion.js';

applyDict(uk);
const L = (en, ukText) => (lang === 'uk' ? ukText : en);

// Wine cards
document.querySelector('[data-wine-track]').innerHTML = wines
  .map(
    (w) => `
  <article class="wine-card" style="--tone:${w.tone}">
    <div class="wine-glow" aria-hidden="true"></div>
    <div class="relative">${bottle(w, { size: 'bottle' })}</div>
    <p class="relative mt-6 text-xs tracking-[0.18em] text-gold">${t(w.style).toUpperCase()} · ${w.abv}</p>
    <h3 class="relative mt-2 font-display text-3xl leading-tight">${t(w.name)} <span class="italic text-stone/50">${w.year}</span></h3>
    <p class="relative mt-3 grow text-[15px] leading-relaxed text-stone/65">${t(w.notes)}</p>
    <div class="relative mt-6 flex items-center justify-between gap-4 border-t border-stone/10 pt-5">
      <span class="font-display text-2xl">${uah(w.price)}</span>
      <button type="button" class="btn btn-gold px-5 py-3 text-sm" data-add="${w.id}">${L('Add to order', 'У кошик')}</button>
    </div>
  </article>`,
  )
  .join('');

// Seasons
document.querySelector('[data-seasons]').innerHTML = seasons
  .map(
    (s, i) => `
  <article class="season ${i % 2 ? 'lg:mt-16' : ''}">
    <div class="overflow-hidden rounded-[22px]"><img src="${img(s.photo, 700, 900)}" alt="" class="aspect-[7/9] w-full object-cover" loading="lazy" /></div>
    <p class="mt-5 text-sm text-ink/50">${t(s.months)}</p>
    <h3 class="mt-1 font-display text-3xl">${t(s.name)}</h3>
    <p class="mt-3 text-[15px] leading-relaxed text-ink/65">${t(s.text)}</p>
  </article>`,
  )
  .join('');

// Tastings + booking options
document.querySelector('[data-tastings]').innerHTML = tastings
  .map(
    (x) => `
  <article class="tasting flex flex-col overflow-hidden rounded-[26px] bg-cellar/25">
    <div class="overflow-hidden"><img src="${img(x.photo, 800, 620)}" alt="" class="aspect-[4/3] w-full object-cover" loading="lazy" /></div>
    <div class="flex grow flex-col p-6">
      <p class="text-sm text-stone/60">${t(x.time)}</p>
      <h3 class="mt-2 font-display text-3xl">${t(x.name)}</h3>
      <p class="mt-3 grow text-[15px] leading-relaxed text-stone/75">${t(x.text)}</p>
      <div class="mt-6 flex items-center justify-between border-t border-stone/15 pt-5">
        <span class="font-display text-2xl">${uah(x.price)} <span class="font-sans text-sm text-stone/60">${L('per guest', 'з гостя')}</span></span>
        <a href="#book" class="link text-sm font-medium" data-pick="${x.id}">${L('Book', 'Забронювати')}</a>
      </div>
    </div>
  </article>`,
  )
  .join('');
document.querySelector('[data-tasting-options]').innerHTML = tastings
  .map(
    (x, i) => `
  <label class="option block cursor-pointer">
    <input type="radio" name="tasting" value="${x.id}" class="peer sr-only" ${i === 0 ? 'checked' : ''} />
    <span class="option-box"><span><span class="block font-semibold">${t(x.name)}</span><span class="block text-sm opacity-70">${t(x.time)}</span></span><span class="font-display text-xl">${uah(x.price)}</span></span>
  </label>`,
  )
  .join('');
document.addEventListener('click', (e) => {
  const pick = e.target.closest('[data-pick]');
  if (pick) document.querySelector(`input[name="tasting"][value="${pick.dataset.pick}"]`).checked = true;
});
const dateInput = document.querySelector('input[name="date"]');
const tomorrow = new Date(Date.now() + 864e5);
dateInput.min = tomorrow.toISOString().slice(0, 10);

initUI();
langSwitch();
initCartUI();
initMotion();
horizontalScroll(document.querySelector('.wines'), document.querySelector('[data-wine-track]'));

// Hero entrance
const heroIn = document.querySelectorAll('.hero-in');
if (reduced) heroIn.forEach((el) => (el.style.opacity = 1));
else {
  gsap.to(heroIn, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.6 });
  gsap.fromTo('.hero-bg', { scale: 1.18 }, { scale: 1, duration: 2.6, ease: 'expo.out' });
  gsap.to('.hero-bg', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } });
}
