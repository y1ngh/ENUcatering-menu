import React from 'react';
import DishCard from '../components/DishCard';
import { CATEGORIES } from '../data/categories';
import { DISHES } from '../data/dishes';
import { SORTS, selectDishes } from '../utils';

export default function Menu({ filters, setFilters, onOpen }) {
  const set = (patch) => setFilters({ ...filters, ...patch });
  const list = selectDishes(DISHES, filters);
  const chips = [{ id: 'all', name: 'Все блюда' }, ...CATEGORIES];
  return (
    <div className="wrap section">
      <h1>Меню</h1>
      <div className="toolbar">
        <label>Поиск по названию
          <input id="search" type="search" value={filters.query} placeholder="Например, суп"
            onChange={(e) => set({ query: e.target.value })} />
        </label>
        <label>Сортировка
          <select id="sort" value={filters.sort} onChange={(e) => set({ sort: e.target.value })}>
            {Object.entries(SORTS).map(([id, s]) => <option key={id} value={id}>{s.label}</option>)}
          </select>
        </label>
      </div>
      <div className="chips" role="group" aria-label="Категории">
        {chips.map((c) => (
          <button key={c.id} className="chip" aria-pressed={filters.category === c.id} onClick={() => set({ category: c.id })}>
            {c.name}
          </button>
        ))}
      </div>
      <p className="muted" role="status">Найдено: {list.length}</p>
      {list.length ? (
        <div className="grid">{list.map((d) => <DishCard key={d.id} dish={d} onOpen={onOpen} />)}</div>
      ) : (
        <div className="empty">
          <p>{filters.query ? 'По такому запросу блюд нет.' : 'В этой категории пока нет блюд.'}</p>
          <button className="btn ghost" onClick={() => set({ query: '', category: 'all' })}>Показать все блюда</button>
        </div>
      )}
    </div>
  );
}
