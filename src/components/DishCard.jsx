import React from 'react';
import Photo from './Photo';
import { categoryName, fmt, known, kz } from '../utils';

export default function DishCard({ dish, onOpen }) {
  const meta = [
    known(dish.timeMin) && fmt(dish.timeMin, 'мин'),
    known(dish.portionG) && fmt(dish.portionG, dish.portionUnit || 'г'),
    known(dish.nutrition.kcal) && fmt(dish.nutrition.kcal, 'ккал'),
  ].filter(Boolean);
  return (
    <article className="card" onClick={() => onOpen(dish.id)}>
      <Photo dish={dish} />
      <div className="card-body">
        <p className="card-cat">{categoryName(dish.category)}</p>
        <h3 className={kz(dish.name)}>{dish.name}</h3>
        {dish.demo && <span className="badge">Демонстрационный пример</span>}
        <p className="card-meta">{meta.length ? meta.join(' · ') : 'Данные о порции уточняются'}</p>
        {dish.menuPrice != null && <p className="card-price">{dish.menuPrice.toLocaleString('ru-RU')} ₸</p>}
        <button className="btn ghost" onClick={(e) => { e.stopPropagation(); onOpen(dish.id); }}
          aria-label={`Подробнее: ${dish.name}`}>
          Подробнее
        </button>
      </div>
    </article>
  );
}
