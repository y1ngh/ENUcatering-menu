import React from 'react';
import { CATEGORIES } from '../data/categories';
import { DISHES } from '../data/dishes';

const plural = (n) => {
  const a = n % 10, b = n % 100;
  return a === 1 && b !== 11 ? 'блюдо' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'блюда' : 'блюд';
};

export default function Categories({ onPick }) {
  return (
    <div className="wrap section">
      <h1>Категории</h1>
      <div className="cat-grid">
        {CATEGORIES.map((c) => {
          const n = DISHES.filter((d) => d.category === c.id).length;
          return (
            <button key={c.id} className="cat" onClick={() => onPick(c.id)}>
              <span className="cat-name">{c.name}</span>
              <span className="muted">{n ? `${n} ${plural(n)}` : 'Пока пусто'}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
