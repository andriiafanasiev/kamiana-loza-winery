// Wine list shared by the home page and the shop.
export const img = (id, w = 1200, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;

export const types = [
  { id: 'all', name: 'Усі' },
  { id: 'red', name: 'Червоні' },
  { id: 'white', name: 'Білі' },
  { id: 'rose', name: 'Рожеві' },
  { id: 'sparkling', name: 'Ігристі' },
];

export const wines = [
  { id: 'saperavi-21', name: 'Сапераві', year: 2021, type: 'red', style: 'Червоне сухе', abv: '13,5%', price: 620, tone: '#3b0d16', glass: '#17200f', capsule: '#6d1f2b',
    notes: 'Чорна вишня, тютюн, какао. Щільне і довге, 14 місяців у французькому дубі.', pairing: 'Баранина, бринза, гриби', serve: '16–18°C', aging: '14 місяців у дубі', featured: true },
  { id: 'odesa-black-22', name: 'Одеський чорний', year: 2022, type: 'red', style: 'Червоне сухе', abv: '13%', price: 480, tone: '#2c0a14', glass: '#17200f', capsule: '#1d2519',
    notes: 'Місцевий сорт, який ми любимо найбільше. Ожина, чорнослив, щільні таніни.', pairing: 'Шашлик, печені овочі', serve: '16–18°C', aging: '8 місяців у дубі' },
  { id: 'cabernet-19', name: 'Каберне Резерв', year: 2019, type: 'red', style: 'Червоне сухе', abv: '14%', price: 890, tone: '#4a1220', glass: '#141b0d', capsule: '#c9a86b',
    notes: 'Тільки найкращі роки. Кедр, касис, графіт і довгий теплий післясмак.', pairing: 'Стейк, витримані сири', serve: '17–18°C', aging: '24 місяці у дубі' },
  { id: 'sukholimansky-23', name: 'Сухолиманський білий', year: 2023, type: 'white', style: 'Біле сухе', abv: '12%', price: 390, tone: '#d9c77a', glass: '#c9d2a6', capsule: '#323f2b',
    notes: 'Сорт, виведений в Одесі. Зелене яблуко, липовий цвіт, морська солонуватість.', pairing: 'Мідії, бринза, салати', serve: '8–10°C', aging: 'Нержавіюча сталь' },
  { id: 'chardonnay-22', name: 'Шардоне', year: 2022, type: 'white', style: 'Біле сухе', abv: '12,5%', price: 450, tone: '#e0c066', glass: '#c9d2a6', capsule: '#c9a86b',
    notes: 'Пів року на осаді. Груша, вершки, легкий лісовий горіх.', pairing: 'Риба на грилі, курка', serve: '10–12°C', aging: '6 місяців на осаді' },
  { id: 'riesling-23', name: 'Рислінг', year: 2023, type: 'white', style: 'Біле напівсухе', abv: '11,5%', price: 420, tone: '#e6d98f', glass: '#c9d2a6', capsule: '#6d1f2b',
    notes: 'Абрикос, лайм, медова нота і жвава кислотність.', pairing: 'Азійська кухня, фрукти', serve: '8–10°C', aging: 'Нержавіюча сталь' },
  { id: 'merlot-rose-23', name: 'Мерло Розе', year: 2023, type: 'rose', style: 'Рожеве сухе', abv: '12%', price: 380, tone: '#e58b86', glass: '#f2d5cf', capsule: '#e58b86',
    notes: 'Полуниця, грейпфрут, свіжа м\'ята. Вино для довгого літнього вечора.', pairing: 'Тартар, ягідні десерти', serve: '8–10°C', aging: 'Нержавіюча сталь' },
  { id: 'brut-rose-22', name: 'Брют Розе', year: 2022, type: 'sparkling', style: 'Ігристе брют', abv: '12%', price: 560, tone: '#efa79a', glass: '#1d2519', capsule: '#c9a86b',
    notes: 'Класичний метод, 18 місяців на дріжджах. Тонкий перляж і нота бріош.', pairing: 'Устриці, святкові закуски', serve: '6–8°C', aging: '18 місяців на дріжджах' },
];

export const tastings = [
  { id: 'intro', name: 'Знайомство', price: 650, time: '1 година', text: '5 вин у винотеці, сир і хліб з місцевої пекарні. Щодня о 12:00, 15:00 і 17:00.', photo: '1598306442928-4d90f32c6866' },
  { id: 'cellar', name: 'Погріб', price: 1100, time: '2 години', text: 'Прогулянка виноградником, екскурсія погребом і 7 вин, включно з двома прямо з бочки.', photo: '1783443799503-e1587f423bd0' },
  { id: 'dinner', name: 'Вечеря серед лози', price: 2400, time: '3 години', text: 'Сет із п\'яти страв від шефа з парою до кожного вина. З травня по вересень, по суботах.', photo: '1558670460-cad0c19b1840' },
];

export const uah = (n) => n.toLocaleString('uk-UA') + ' ₴';
