import './style.css';
import { applyDict, langSwitch, t, lang } from './lib/i18n.js';
import { uk } from './uk.js';
import { tastings, seasons, img, uah } from './data.js';
import { initCartUI } from './cart.js';
import { initDusk } from './dusk.js';
import { initRange } from './range.js';
import { initBooking } from './booking.js';
import { initUI } from './lib/ui.js';
import { initMotion } from './lib/motion.js';

applyDict(uk);
const L = (en, ukText) => (lang === 'uk' ? ukText : en);

// Seasons: four tall photos, the one under the pointer (or tapped) opens
const strip = document.querySelector('[data-seasons]');
strip.innerHTML = seasons
  .map(
    (s, i) => `
  <button type="button" class="season" aria-pressed="${i === 2}">
    <img src="${img(s.photo, 1200, 1400)}" alt="" loading="lazy" />
    <span class="season-name">${t(s.name)}</span>
    <span class="season-text"><b>${t(s.months)}</b>${t(s.text)}</span>
  </button>`,
  )
  .join('');
const openSeason = (el) => el && [...strip.children].forEach((s) => s.setAttribute('aria-pressed', String(s === el)));
strip.addEventListener('click', (e) => openSeason(e.target.closest('.season')));
strip.addEventListener('pointerover', (e) => e.pointerType === 'mouse' && openSeason(e.target.closest('.season')));
strip.addEventListener('focusin', (e) => openSeason(e.target.closest('.season')));

// Tastings
document.querySelector('[data-tastings]').innerHTML = tastings
  .map(
    (x) => `
  <article class="poster">
    <img src="${img(x.photo, 900, 1200)}" alt="" loading="lazy" />
    <div>
      <h3>${t(x.name)}</h3>
      <p>${t(x.text)}</p>
      <p class="poster-foot"><span><b>${uah(x.price)}</b> ${L('per guest', 'з гостя')}<br />${t(x.time)}</span><a href="#book" class="btn btn-light" data-pick="${x.id}">${L('Book', 'Обрати')}</a></p>
    </div>
  </article>`,
  )
  .join('');

initBooking();
initRange();
initUI();
langSwitch();
initCartUI();
initMotion();
initDusk();
