// Bottle illustration drawn in SVG so every wine gets its own glass, capsule and label
import { t, lang } from './lib/i18n.js';

const BODY =
  'M50 8h20v6h-1.5v96c0 26 33.5 38 33.5 74v192c0 9-7 16-16 16H34c-9 0-16-7-16-16V184c0-36 33.5-48 33.5-74V14H50z';

export function bottle(w, { size = '' } = {}) {
  const name = t(w.name);
  const words = name.split(' ');
  const line1 = words.length > 1 ? words.slice(0, Math.ceil(words.length / 2)).join(' ') : name;
  const line2 = words.length > 1 ? words.slice(Math.ceil(words.length / 2)).join(' ') : '';
  const uid = w.id;
  const fs = Math.max(...[line1, line2].map((l) => l.length)) > 10 ? 10.5 : 14;
  return `
  <svg viewBox="0 0 120 400" class="${size}" role="img" aria-label="${lang === 'uk' ? 'Пляшка' : 'Bottle'}: ${name} ${w.year}">
    <defs>
      <linearGradient id="g-${uid}" x1="0" x2="1">
        <stop offset="0" stop-color="${w.glass}" stop-opacity=".95"/>
        <stop offset=".35" stop-color="${w.glass}" stop-opacity=".75"/>
        <stop offset=".55" stop-color="#fff" stop-opacity=".18"/>
        <stop offset=".7" stop-color="${w.glass}" stop-opacity=".85"/>
        <stop offset="1" stop-color="${w.glass}"/>
      </linearGradient>
      <clipPath id="c-${uid}"><path d="${BODY}"/></clipPath>
    </defs>
    <g clip-path="url(#c-${uid})">
      <rect width="120" height="400" fill="${w.tone}"/>
      <rect y="0" width="120" height="150" fill="${w.glass}" opacity=".4"/>
      <rect width="120" height="400" fill="url(#g-${uid})"/>
      <rect x="0" y="6" width="120" height="70" fill="${w.capsule}"/>
      <rect x="0" y="72" width="120" height="3" fill="#000" opacity=".2"/>
    </g>
    <rect x="25" y="228" width="70" height="104" rx="3" fill="#f3f2ec"/>
    <text x="60" y="252" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-size="8" letter-spacing="1.2" fill="#5a1822">KAMIANA LOZA</text>
    <line x1="42" x2="78" y1="260" y2="260" stroke="#c49a5a" stroke-width=".8"/>
    <text x="60" y="${line2 ? 282 : 290}" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-style="italic" font-size="${fs}" fill="#1d2519">${line1}</text>
    ${line2 ? `<text x="60" y="298" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-style="italic" font-size="${fs}" fill="#1d2519">${line2}</text>` : ''}
    <text x="60" y="320" text-anchor="middle" font-family="Golos Text, sans-serif" font-size="7" fill="#1d2519" opacity=".7">${w.year}</text>
    <path d="${BODY}" fill="none" stroke="#000" stroke-opacity=".25"/>
  </svg>`;
}
