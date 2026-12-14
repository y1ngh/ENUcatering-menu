import { CATEGORIES } from './data/categories';

export const known = (v) => v !== null && v !== undefined && v !== '';
export const fmt = (v, unit) =>
  known(v) ? `${v.toLocaleString('ru-RU', { maximumFractionDigits: 1 })} ${unit}` : 'Не указано';

export const categoryName = (id) => CATEGORIES.find((c) => c.id === id)?.name ?? 'Без категории';

const norm = (s) => s.toLocaleLowerCase('ru').replace(/ё/g, 'е').trim();
const byName = (a, b) => a.name.localeCompare(b.name, 'ru');
// Блюда без значения всегда в конце списка.
const byNumber = (get, dir = 1) => (a, b) => {
  const x = get(a), y = get(b);
  if (!known(x) || !known(y)) return known(x) ? -1 : known(y) ? 1 : byName(a, b);
  return (x - y) * dir || byName(a, b);
};

export const SORTS = {
  name: { label: 'По названию: А–Я', fn: byName },
  nameDesc: { label: 'По названию: Я–А', fn: (a, b) => byName(b, a) },
  week: { label: 'По учебной неделе', fn: byNumber((d) => d.week) },
  time: { label: 'Сначала быстрые', fn: byNumber((d) => d.timeMin) },
  kcal: { label: 'Сначала менее калорийные', fn: byNumber((d) => d.nutrition.kcal) },
  cost: { label: 'Сначала дешевле по себестоимости', fn: byNumber((d) => d.cost) },
};

export function selectDishes(dishes, { query, category, sort }) {
  const q = norm(query);
  return dishes
    .filter((d) => (category === 'all' || d.category === category) && norm(d.name).includes(q))
    .sort(SORTS[sort].fn);
}

// Playfair Display и Manrope не содержат часть казахских букв.
// Такой текст целиком набирается шрифтом Noto, чтобы буквы в слове не различались.
export const kz = (s) => (/[ӘәҒғҚқҢңӨөҰұҮүҺһ]/.test(s) ? 'kz' : undefined);
