// Wines, tastings and the vineyard year, in English and Ukrainian.
import { lang } from './lib/i18n.js';

export const img = name => wines.some(w => w.id === name)
  ? `./collection/${name}.svg` : `./photos/${name}.webp`;

export const wines = [
  { id: 'saperavi-21', photo: 'saperavi-21', name: { en: 'Saperavi', uk: 'Сапераві' }, year: 2021, style: { en: 'Red, dry', uk: 'Червоне сухе' }, abv: '13.5%', price: 620, tone: '#3b0d16', glass: '#17200f', capsule: '#6d1f2b',
    notes: { en: 'Black cherry, tobacco, cocoa. Dense and long, 14 months in French oak.', uk: 'Чорна вишня, тютюн, какао. Щільне і довге, 14 місяців у французькому дубі.' } },
  { id: 'odesa-black-22', photo: 'odesa-black-22', name: { en: 'Odesa Black', uk: 'Одеський чорний' }, year: 2022, style: { en: 'Red, dry', uk: 'Червоне сухе' }, abv: '13%', price: 480, tone: '#2c0a14', glass: '#17200f', capsule: '#1d2519',
    notes: { en: 'A local grape we love most. Blackberry, prune and firm tannins.', uk: 'Місцевий сорт, який ми любимо найбільше. Ожина, чорнослив, щільні таніни.' } },
  { id: 'cabernet-19', photo: 'cabernet-19', name: { en: 'Cabernet Reserve', uk: 'Каберне Резерв' }, year: 2019, style: { en: 'Red, dry', uk: 'Червоне сухе' }, abv: '14%', price: 890, tone: '#4a1220', glass: '#141b0d', capsule: '#c49a5a',
    notes: { en: 'Only in the best years. Cedar, cassis, graphite and a long warm finish.', uk: 'Тільки в найкращі роки. Кедр, касис, графіт і довгий теплий післясмак.' } },
  { id: 'sukholimansky-23', photo: 'sukholimansky-23', name: { en: 'Sukholimansky', uk: 'Сухолиманський' }, year: 2023, style: { en: 'White, dry', uk: 'Біле сухе' }, abv: '12%', price: 390, tone: '#d9c77a', glass: '#c9d2a6', capsule: '#323f2b',
    notes: { en: 'A grape bred in Odesa. Green apple, linden blossom and a sea-salt edge.', uk: 'Сорт, виведений в Одесі. Зелене яблуко, липовий цвіт, морська солонуватість.' } },
  { id: 'chardonnay-22', photo: 'chardonnay-22', name: { en: 'Chardonnay', uk: 'Шардоне' }, year: 2022, style: { en: 'White, dry', uk: 'Біле сухе' }, abv: '12.5%', price: 450, tone: '#e0c066', glass: '#c9d2a6', capsule: '#c49a5a',
    notes: { en: 'Six months on the lees. Pear, cream and a touch of hazelnut.', uk: 'Пів року на осаді. Груша, вершки, легкий лісовий горіх.' } },
  { id: 'merlot-rose-23', photo: 'merlot-rose-23', name: { en: 'Merlot Rosé', uk: 'Мерло Розе' }, year: 2023, style: { en: 'Rosé, dry', uk: 'Рожеве сухе' }, abv: '12%', price: 380, tone: '#e58b86', glass: '#f2d5cf', capsule: '#e58b86',
    notes: { en: 'Strawberry, grapefruit, fresh mint. A wine for long summer evenings.', uk: 'Полуниця, грейпфрут, свіжа мʼята. Вино для довгого літнього вечора.' } },
  { id: 'brut-rose-22', photo: 'brut-rose-22', name: { en: 'Brut Rosé', uk: 'Брют Розе' }, year: 2022, style: { en: 'Sparkling, brut', uk: 'Ігристе брют' }, abv: '12%', price: 560, tone: '#efa79a', glass: '#1d2519', capsule: '#c49a5a',
    notes: { en: 'Traditional method, 18 months on yeast. Fine bead and a brioche note.', uk: 'Класичний метод, 18 місяців на дріжджах. Тонкий перляж і нота бріош.' } },
];

export const tastings = [
  { id: 'intro', name: { en: 'First sip', uk: 'Знайомство' }, price: 650, time: { en: '1 hour · 5 wines', uk: '1 година · 5 вин' }, photo: 'table',
    text: { en: 'Five wines in the tasting room with local cheese and bread. Daily at 12:00, 15:00 and 17:00.', uk: "П'ять вин у винотеці з місцевим сиром і хлібом. Щодня о 12:00, 15:00 і 17:00." } },
  { id: 'cellar', name: { en: 'Into the cellar', uk: 'Погріб' }, price: 1100, time: { en: '2 hours · 7 wines', uk: '2 години · 7 вин' }, photo: 'cellar',
    text: { en: 'A walk through the rows, a tour of the barrel cellar and seven wines, two straight from the cask.', uk: 'Прогулянка виноградником, екскурсія погребом і сім вин, два з них прямо з бочки.' } },
  { id: 'dinner', name: { en: 'Dinner in the vines', uk: 'Вечеря серед лози' }, price: 2400, time: { en: '3 hours · 5 courses', uk: '3 години · 5 страв' }, photo: 'cover',
    text: { en: "Five courses from our chef, each paired with a wine. Saturdays from May to September.", uk: "П'ять страв від шефа, до кожної своє вино. По суботах з травня по вересень." } },
];

export const seasons = [
  { name: { en: 'Spring', uk: 'Весна' }, months: { en: 'March – May', uk: 'Березень – травень' }, photo: 'morning',
    text: { en: 'Last year\'s wine rests in steel tanks while the first leaves open on the slope.', uk: 'Торішнє вино відпочиває в сталевих ємностях, а на схилі розпускається перше листя.' } },
  { name: { en: 'Summer', uk: 'Літо' }, months: { en: 'June – August', uk: 'Червень – серпень' }, photo: 'summer',
    text: { en: 'We thin the leaves by hand so every bunch sees the sun. Vineyard walks daily until 17:00.', uk: 'Проріджуємо листя вручну, щоб кожне гроно бачило сонце. Прогулянки рядами щодня до 17:00.' } },
  { name: { en: 'Harvest', uk: 'Збір' }, months: { en: 'September', uk: 'Вересень' }, photo: 'vines',
    text: { en: 'Picked by hand in the cool of the morning. Two weekends a year you can join the harvest.', uk: 'Збираємо вручну зранку, поки прохолодно. Два вікенди на рік можна долучитися до збору.' } },
  { name: { en: 'Winter', uk: 'Зима' }, months: { en: 'December – February', uk: 'Грудень – лютий' }, photo: 'winter',
    text: { en: 'The vines sleep and the wine ages in oak. Cellar tastings run all winter.', uk: 'Лоза спить, вино дозріває в дубі. Дегустації в погребі тривають усю зиму.' } },
];

export const uah = (n) => n.toLocaleString(lang === 'uk' ? 'uk-UA' : 'en-GB').replace(/,/g, ' ') + ' ₴';
