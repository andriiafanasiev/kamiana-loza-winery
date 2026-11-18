// Tiny cart shared between pages. Saved in localStorage when the browser allows it.
import { wines, uah } from './data.js';
import { bottle } from './bottle.js';
import { gsap, reduced } from './lib/motion.js';

const KEY = 'kamiana-loza-cart';
export const FREE_DELIVERY = 2000;

let items = {};
try {
  items = JSON.parse(localStorage.getItem(KEY)) || {};
} catch {
  items = {};
}

const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* storage can be blocked, the cart still works for this page view */
  }
  document.dispatchEvent(new CustomEvent('cart:change'));
};

export const cart = {
  add(id, qty = 1) {
    items[id] = Math.min(24, (items[id] || 0) + qty);
    save();
  },
  set(id, qty) {
    if (qty <= 0) delete items[id];
    else items[id] = Math.min(24, qty);
    save();
  },
  clear() {
    items = {};
    save();
  },
  lines: () => Object.entries(items).map(([id, qty]) => ({ wine: wines.find((w) => w.id === id), qty })).filter((l) => l.wine),
  count: () => Object.values(items).reduce((a, b) => a + b, 0),
  total: () => cart.lines().reduce((s, l) => s + l.wine.price * l.qty, 0),
};

const DRAWER = `
<aside id="cart" class="drawer fixed inset-y-0 right-0 z-[60] flex w-full max-w-md flex-col bg-moss text-chalk" aria-label="Кошик">
  <div class="flex items-center justify-between border-b border-chalk/10 px-5 py-4">
    <p class="display text-3xl">Кошик</p>
    <button type="button" data-cart-close class="grid size-11 place-items-center rounded-full border border-chalk/25" aria-label="Закрити кошик">
      <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14"/></svg>
    </button>
  </div>
  <div class="grow overflow-y-auto px-5" data-lenis-prevent>
    <ul data-cart-lines></ul>
    <form class="grid gap-3 py-6" hidden novalidate>
      <p class="display text-2xl">Доставка</p>
      <label class="grid gap-1.5 text-sm">Ім'я та прізвище<input class="field" name="name" autocomplete="name" required /></label>
      <label class="grid gap-1.5 text-sm">Телефон<input class="field" name="phone" type="tel" autocomplete="tel" placeholder="+380" required /></label>
      <label class="grid gap-1.5 text-sm">Місто і відділення Нової пошти<input class="field" name="np" required /></label>
      <label class="flex items-start gap-3 text-sm"><input type="checkbox" required class="mt-1 size-4 accent-gold" />Мені виповнилося 18 років</label>
      <button class="mt-2 rounded-full bg-gold px-6 py-3.5 font-medium text-olive">Оформити замовлення</button>
    </form>
    <div data-cart-done hidden class="py-10">
      <p class="display text-3xl">Дякуємо!</p>
      <p class="mt-2 text-chalk/70">Ми зателефонуємо, щоб підтвердити замовлення, і відправимо його протягом дня.</p>
    </div>
  </div>
  <div class="border-t border-chalk/10 px-5 py-5">
    <p data-free-text class="text-sm text-chalk/70"></p>
    <div class="mt-2 h-1 overflow-hidden rounded-full bg-chalk/10"><div data-free-bar class="h-full origin-left bg-gold transition-transform duration-700"></div></div>
    <div class="mt-4 flex items-baseline justify-between"><span>Разом</span><span data-cart-total class="display text-3xl"></span></div>
    <button type="button" data-checkout class="mt-4 w-full rounded-full bg-chalk px-6 py-3.5 font-medium text-olive disabled:opacity-40">Оформити</button>
  </div>
</aside>
<div class="drawer-backdrop fixed inset-0 z-[55] bg-black/50" data-cart-close aria-hidden="true"></div>`;

// Drawer UI: [data-cart-open] buttons, #cart drawer, [data-cart-count] badges
export function initCartUI() {
  document.body.insertAdjacentHTML('beforeend', DRAWER);
  const drawer = document.querySelector('#cart');
  const list = drawer.querySelector('[data-cart-lines]');
  const totalEl = drawer.querySelector('[data-cart-total]');
  const freeBar = drawer.querySelector('[data-free-bar]');
  const freeText = drawer.querySelector('[data-free-text]');
  const checkout = drawer.querySelector('[data-checkout]');
  const form = drawer.querySelector('form');
  const done = drawer.querySelector('[data-cart-done]');

  const open = (state) => {
    drawer.classList.toggle('is-open', state);
    drawer.toggleAttribute('inert', !state);
    document.body.classList.toggle('drawer-open', state);
    if (state) drawer.querySelector('[data-cart-close]').focus();
  };
  drawer.setAttribute('inert', '');

  const render = () => {
    const lines = cart.lines();
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = cart.count();
      el.hidden = cart.count() === 0;
    });
    list.innerHTML = lines.length
      ? lines
          .map(
            ({ wine: w, qty }) => `
        <li class="flex gap-4 border-b border-chalk/10 py-4">
          <div class="w-10 shrink-0">${bottle(w, { size: 'w-full' })}</div>
          <div class="grow">
            <p class="display text-xl">${w.name} ${w.year}</p>
            <p class="text-sm text-chalk/60">${uah(w.price)}</p>
            <div class="mt-2 flex items-center gap-1">
              <button type="button" class="qty" data-qty="${w.id}" data-d="-1" aria-label="Менше">−</button>
              <span class="w-8 text-center">${qty}</span>
              <button type="button" class="qty" data-qty="${w.id}" data-d="1" aria-label="Більше">+</button>
            </div>
          </div>
          <p class="font-medium">${uah(w.price * qty)}</p>
        </li>`,
          )
          .join('')
      : '<li class="py-10 text-center text-chalk/60">Кошик порожній. Почніть з Сапераві, з ним не помилитесь.</li>';
    const total = cart.total();
    totalEl.textContent = uah(total);
    const left = FREE_DELIVERY - total;
    freeBar.style.transform = `scaleX(${Math.min(1, total / FREE_DELIVERY)})`;
    freeText.textContent = left > 0 ? `До безкоштовної доставки ${uah(left)}` : 'Доставка Новою поштою безкоштовна';
    checkout.disabled = lines.length === 0;
  };

  list.addEventListener('click', (e) => {
    const b = e.target.closest('[data-qty]');
    if (!b) return;
    const line = cart.lines().find((l) => l.wine.id === b.dataset.qty);
    cart.set(b.dataset.qty, line.qty + Number(b.dataset.d));
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-cart-open]')) open(true);
    if (e.target.closest('[data-cart-close]')) open(false);
    const add = e.target.closest('[data-add]');
    if (add) {
      cart.add(add.dataset.add);
      const prev = add.textContent;
      add.textContent = 'Додано в кошик';
      setTimeout(() => (add.textContent = prev), 1400);
      if (!reduced) gsap.fromTo('[data-cart-count]', { scale: 1.6 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1,0.4)' });
    }
  });
  window.addEventListener('keydown', (e) => e.key === 'Escape' && drawer.classList.contains('is-open') && open(false));

  checkout.addEventListener('click', () => {
    form.hidden = false;
    checkout.hidden = true;
    form.querySelector('input').focus();
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    form.hidden = true;
    done.hidden = false;
    cart.clear();
  });

  document.addEventListener('cart:change', render);
  render();
}
