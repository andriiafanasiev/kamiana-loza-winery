// One photographed bottle, seven wines. The photo is clipped to the bottle's outline, the clear neck
// and the capsule are tinted with blend modes, and the blank label gets a printed one.
import { bottlePhoto } from './data.js';
import { t } from './lib/i18n.js';

// Contour lines of the slope, different on every label
function contours(seed) {
  let s = seed;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const phase = r() * 6;
  const amp = 5 + r() * 7;
  return Array.from({ length: 7 }, (_, k) => {
    const pts = Array.from({ length: 21 }, (_, i) => `${i * 5},${(12 + k * 6.4 + Math.sin(i / (3 + r() * 0.2) + phase + k * 0.34) * amp * (1 - k * 0.09)).toFixed(1)}`);
    return `<polyline points="${pts.join(' ')}" />`;
  }).join('');
}

export function bottle(w, width = 420) {
  const seed = [...w.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 99991;
  return `<div class="bottle ${w.glass ? 'is-light' : ''}" style="--tone:${w.tone};--glass:${w.glass || '#1c2412'}">
    <div class="bottle-shape"><img src="${bottlePhoto(width)}" alt="" draggable="false" /><i class="b-cap"></i><i class="b-neck"></i><i class="b-body"></i><i class="b-foot"></i></div>
    <div class="b-label" aria-hidden="true"><small>${t({ en: 'Kamiana Loza', uk: 'Камʼяна Лоза' })}</small><svg viewBox="0 0 100 62" preserveAspectRatio="none">${contours(seed)}</svg><b style="--n:${Math.max(...t(w.name).split(' ').map((x) => x.length))}">${t(w.name)}</b><small>${w.year}</small></div>
  </div>`;
}
