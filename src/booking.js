// Booking form: tasting, one of the next fourteen days in the visitor's language, number of guests.
import { tastings, uah } from './data.js';
import { t, lang } from './lib/i18n.js';

const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function initBooking() {
  const form = document.querySelector('[data-demo-form="book-done"]');
  form.querySelector('[data-tasting-options]').innerHTML = tastings
    .map((x, i) => `<label class="option"><input type="radio" name="tasting" value="${x.id}" ${i ? '' : 'checked'} /><span><b>${t(x.name)}</b><small>${t(x.time)}</small><em>${uah(x.price)}</em></span></label>`)
    .join('');

  const locale = lang === 'uk' ? 'uk-UA' : 'en-GB';
  const days = form.querySelector('[data-days]');
  // dinners are served on Saturdays from May to September, everything else runs daily
  const open = (d, tasting) => tasting !== 'dinner' || (d.getDay() === 6 && d.getMonth() >= 4 && d.getMonth() <= 8);
  const render = () => {
    const tasting = form.elements.tasting.value;
    const list = [];
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    for (let i = 0; list.length < (tasting === 'dinner' ? 6 : 14) && i < 400; i++) {
      d.setDate(d.getDate() + 1);
      if (open(d, tasting)) list.push(new Date(d));
    }
    days.innerHTML = list
      .map((x, i) => `<label class="day"><input type="radio" name="date" value="${iso(x)}" ${i ? '' : 'checked'} /><span><small>${x.toLocaleDateString(locale, { weekday: 'short' })}</small><b>${x.getDate()}</b><small>${x.toLocaleDateString(locale, { month: 'short' }).replace('.', '')}</small></span></label>`)
      .join('');
    days.scrollLeft = 0;
  };
  render();
  form.addEventListener('change', (e) => e.target.name === 'tasting' && render());

  const out = form.querySelector('[data-guests]');
  form.addEventListener('click', (e) => {
    const b = e.target.closest('[data-step]');
    if (b) out.value = Math.min(20, Math.max(2, Number(out.value) + Number(b.dataset.step)));
  });

  document.addEventListener('click', (e) => {
    const pick = e.target.closest('[data-pick]');
    if (!pick) return;
    form.querySelector(`input[name="tasting"][value="${pick.dataset.pick}"]`).checked = true;
    render();
  });
}
