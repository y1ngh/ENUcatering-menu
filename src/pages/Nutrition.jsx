import React, { useState } from 'react';
import { DISHES } from '../data/dishes';
import { METRICS } from '../config';
import { categoryName, fmt, known, kz } from '../utils';

const MAX = 4;

export default function Nutrition({ onOpen }) {
  const [picked, setPicked] = useState([]);
  const [per100, setPer100] = useState(false);

  const value = (d, key) => {
    const v = d.nutrition[key];
    if (!known(v)) return null;
    if (!per100) return v;
    return d.nutrition100?.[key] ?? (d.portionG ? (v * 100) / d.portionG : null);
  };
  const toggle = (id) =>
    setPicked(picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id]);
  const chosen = picked.map((id) => DISHES.find((d) => d.id === id)).filter(Boolean);

  return (
    <div className="wrap section">
      <h1>КБЖУ</h1>
      <p className="muted">Для напитков показатели приведены на 100 мл и порцию; для остальных позиций — на 100 г и порцию. Значения расчётные.</p>
      <p>Отметьте от двух до четырёх блюд, чтобы сравнить их. Значения появятся после внесения расчётов по каждому блюду.</p>
      <div className="chips" role="group" aria-label="Расчёт">
        <button className="chip" aria-pressed={!per100} onClick={() => setPer100(false)}>На порцию</button>
        <button className="chip" aria-pressed={per100} onClick={() => setPer100(true)}>На 100 г / мл</button>
      </div>
      <div className="scroll">
        <table className="nutri">
          <thead>
            <tr><th>Сравнить</th>{METRICS.map((m) => <th key={m.key} className="num">{m.label}, {m.unit}</th>)}</tr>
          </thead>
          <tbody>
            {DISHES.map((d) => (
              <tr key={d.id}>
                <td>
                  <label className="pick">
                    <input type="checkbox" id={`cmp-${d.id}`} checked={picked.includes(d.id)}
                      disabled={!picked.includes(d.id) && picked.length >= MAX} onChange={() => toggle(d.id)} />
                    <span className={kz(d.name)}>{d.name}</span>
                  </label>
                  <span className="muted small">{d.demo ? 'Демонстрационный пример' : categoryName(d.category)}</span>
                  <button className="link" onClick={() => onOpen(d.id)}>Карточка блюда</button>
                </td>
                {METRICS.map((m) => {
                  const v = value(d, m.key);
                  return <td key={m.key} className="num">{known(v) ? v.toLocaleString('ru-RU', { maximumFractionDigits: 1 }) : '—'}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Сравнение</h2>
      {chosen.length < 2 ? (
        <p className="empty">Выберите ещё {2 - chosen.length === 2 ? 'два блюда' : 'одно блюдо'} в таблице выше.</p>
      ) : (
        <div className="compare">
          {METRICS.map((m) => {
            const max = Math.max(0, ...chosen.map((d) => value(d, m.key) ?? 0));
            return (
              <section key={m.key}>
                <h3>{m.label}</h3>
                {chosen.map((d) => {
                  const v = value(d, m.key);
                  return (
                    <div key={d.id} className="bar-row">
                      <span className={kz(d.name)}>{d.name}</span>
                      <span className="muted">{known(v) ? fmt(v, m.unit) : 'Нет данных'}</span>
                      <div className="bar"><i style={{ width: max && known(v) ? `${(v / max) * 100}%` : 0 }} /></div>
                    </div>
                  );
                })}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
