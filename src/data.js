// Wines, tastings and the vineyard year, in English and Ukrainian.
import { lang } from './lib/i18n.js';

export const img = (id, w = 1200, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;

// Studio-clean bottle with a blank label: https://unsplash.com/photos (photo 1676024462895), cropped in source pixels
export const bottlePhoto = (w = 420) => `https://images.unsplash.com/photo-1676024462895-619539731e07?rect=1680,1224,1488,5400&w=${w}&auto=format&q=85`;

// bg: the room, tone: print and capsule, glass: tint for light wines (none for reds)
export const wines = [
  { id: 'saperavi-21', name: { en: 'Saperavi', uk: 'Сапераві' }, year: 2021, style: { en: 'Red, dry', uk: 'Червоне сухе' }, abv: '13.5%', price: 620, bg: '#3a0812', tone: '#8c1428', glass: null,
    notes: { en: 'Black cherry, tobacco, cocoa. Dense and long, 14 months in French oak.', uk: 'Чорна вишня, тютюн, какао. Щільне і довге, 14 місяців у французькому дубі.' } },
  { id: 'odesa-black-22', name: { en: 'Odesa Black', uk: 'Одеський чорний' }, year: 2022, style: { en: 'Red, dry', uk: 'Червоне сухе' }, abv: '13%', price: 480, bg: '#1d1030', tone: '#43277a', glass: null,
    notes: { en: 'A local grape we love most. Blackberry, prune and firm tannins.', uk: 'Місцевий сорт, який ми любимо найбільше. Ожина, чорнослив, щільні таніни.' } },
  { id: 'cabernet-19', name: { en: 'Cabernet Reserve', uk: 'Каберне Резерв' }, year: 2019, style: { en: 'Red, dry', uk: 'Червоне сухе' }, abv: '14%', price: 890, bg: '#43210c', tone: '#b0561c', glass: null,
    notes: { en: 'Only in the best years. Cedar, cassis, graphite and a long warm finish.', uk: 'Тільки в найкращі роки. Кедр, касис, графіт і довгий теплий післясмак.' } },
  { id: 'sukholimansky-23', name: { en: 'Sukholimansky', uk: 'Сухолиманський' }, year: 2023, style: { en: 'White, dry', uk: 'Біле сухе' }, abv: '12%', price: 390, bg: '#3f4f1e', tone: '#6f8a2a', glass: '#a9b04a',
    notes: { en: 'A grape bred in Odesa. Green apple, linden blossom and a sea-salt edge.', uk: 'Сорт, виведений в Одесі. Зелене яблуко, липовий цвіт, морська солонуватість.' } },
  { id: 'chardonnay-22', name: { en: 'Chardonnay', uk: 'Шардоне' }, year: 2022, style: { en: 'White, dry', uk: 'Біле сухе' }, abv: '12.5%', price: 450, bg: '#7a5412', tone: '#b8841c', glass: '#d9a93a',
    notes: { en: 'Six months on the lees. Pear, cream and a touch of hazelnut.', uk: 'Пів року на осаді. Груша, вершки, легкий лісовий горіх.' } },
  { id: 'merlot-rose-23', name: { en: 'Merlot Rosé', uk: 'Мерло Розе' }, year: 2023, style: { en: 'Rosé, dry', uk: 'Рожеве сухе' }, abv: '12%', price: 380, bg: '#8e3440', tone: '#c9505c', glass: '#e2707a',
    notes: { en: 'Strawberry, grapefruit, fresh mint. A wine for long summer evenings.', uk: 'Полуниця, грейпфрут, свіжа мʼята. Вино для довгого літнього вечора.' } },
  { id: 'telti-kuruk-23', name: { en: 'Telti-Kuruk', uk: 'Тельті-Курук' }, year: 2023, style: { en: 'White, dry', uk: 'Біле сухе' }, abv: '12%', price: 560, bg: '#1c4a4c', tone: '#2d7f80', glass: '#8fb79a',
    notes: { en: 'An old Black Sea grape that almost disappeared. Quince, dried herbs, wet stone.', uk: 'Старий чорноморський сорт, який майже зник. Айва, сухі трави, мокрий камінь.' } },
];

export const tastings = [
  { id: 'intro', name: { en: 'First sip', uk: 'Знайомство' }, price: 650, time: { en: '1 hour, 5 wines', uk: '1 година, 5 вин' }, photo: '1793638453385-2956523e3f4f',
    text: { en: 'Five wines in the tasting room with local cheese and bread. Daily at 12:00, 15:00 and 17:00.', uk: "П'ять вин у винотеці з місцевим сиром і хлібом. Щодня о 12:00, 15:00 і 17:00." } },
  { id: 'cellar', name: { en: 'Into the cellar', uk: 'Погріб' }, price: 1100, time: { en: '2 hours, 7 wines', uk: '2 години, 7 вин' }, photo: '1776191707324-b57d410d180b',
    text: { en: 'A walk through the rows, a tour of the barrel cellar and seven wines, two straight from the cask.', uk: 'Прогулянка виноградником, екскурсія погребом і сім вин, два з них прямо з бочки.' } },
  { id: 'dinner', name: { en: 'Dinner in the vines', uk: 'Вечеря серед лози' }, price: 2400, time: { en: '3 hours, 5 courses', uk: '3 години, 5 страв' }, photo: '1558670460-cad0c19b1840',
    text: { en: "Five courses from our chef, each paired with a wine. Saturdays from May to September.", uk: "П'ять страв від шефа, до кожної своє вино. По суботах з травня по вересень." } },
];

export const seasons = [
  { name: { en: 'Spring', uk: 'Весна' }, months: { en: 'March – May', uk: 'Березень – травень' }, photo: '1567072629554-20e689de2400',
    text: { en: 'Last year\'s wine rests in steel tanks while the first leaves open on the slope.', uk: 'Торішнє вино відпочиває в сталевих ємностях, а на схилі розпускається перше листя.' } },
  { name: { en: 'Summer', uk: 'Літо' }, months: { en: 'June – August', uk: 'Червень – серпень' }, photo: '1585545820754-8c07c0d82251',
    text: { en: 'We thin the leaves by hand so every bunch sees the sun. Vineyard walks daily until 17:00.', uk: 'Проріджуємо листя вручну, щоб кожне гроно бачило сонце. Прогулянки рядами щодня до 17:00.' } },
  { name: { en: 'Harvest', uk: 'Збір' }, months: { en: 'September', uk: 'Вересень' }, photo: '1698716206716-b49fa8da84ea',
    text: { en: 'Picked by hand in the cool of the morning. Two weekends a year you can join the harvest.', uk: 'Збираємо вручну зранку, поки прохолодно. Два вікенди на рік можна долучитися до збору.' } },
  { name: { en: 'Winter', uk: 'Зима' }, months: { en: 'December – February', uk: 'Грудень – лютий' }, photo: '1783443799503-e1587f423bd0',
    text: { en: 'The vines sleep and the wine ages in oak. Cellar tastings run all winter.', uk: 'Лоза спить, вино дозріває в дубі. Дегустації в погребі тривають усю зиму.' } },
];

export const uah = (n) => n.toLocaleString(lang === 'uk' ? 'uk-UA' : 'en-GB').replace(/,/g, ' ') + ' ₴';
