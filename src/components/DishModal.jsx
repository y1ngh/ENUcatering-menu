import React, { useEffect, useRef } from 'react';
import Photo from './Photo';
import TechCard from './TechCard';
import { METRICS } from '../config';
import { categoryName, fmt, kz } from '../utils';

export default function DishModal({ dish, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [dish.id]);

  return (
    <dialog ref={ref} className="modal" aria-labelledby="dish-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === ref.current && onClose()}>
      <div className="modal-inner">
        <button className="close" onClick={onClose}>Закрыть</button>
        <div className="modal-top">
          <Photo dish={dish} />
          <div>
            <p className="card-cat">{categoryName(dish.category)}{dish.week ? ` · неделя ${dish.week}` : ''}</p>
            <h2 id="dish-title" className={kz(dish.name)}>{dish.name}</h2>
            {dish.demo && <span className="badge">Демонстрационный пример</span>}
            <p>{dish.description || 'Описание ещё не добавлено.'}</p>
            {dish.recipeSource === 'techcard' ? (
              <p className="muted small">Закладка, выход и технология взяты из технологической карты. КБЖУ и себестоимость рассчитаны.</p>
            ) : dish.nutritionEstimated ? (
              <p className="muted small">Расчётные граммовки и КБЖУ: в исходном меню их не было.</p>
            ) : null}
            {dish.menuPrice != null && <p className="card-price">Цена в меню: {dish.menuPrice.toLocaleString('ru-RU')} ₸</p>}
            <h4>КБЖУ на порцию</h4>
            <dl className="facts four">
              {METRICS.map((m) => (
                <div key={m.key}><dt>{m.label}</dt><dd>{fmt(dish.nutrition[m.key], m.unit)}</dd></div>
              ))}
            </dl>
            <h4>КБЖУ на 100 {dish.portionUnit === 'мл' ? 'мл' : 'г'}</h4>
            <dl className="facts four">
              {METRICS.map((m) => (
                <div key={m.key}><dt>{m.label}</dt><dd>{fmt(dish.nutrition100?.[m.key], m.unit)}</dd></div>
              ))}
            </dl>
          </div>
        </div>
        <TechCard dish={dish} />
      </div>
    </dialog>
  );
}
