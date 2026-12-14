import React from 'react';
import { fmt, known } from '../utils';
import { CURRENCY } from '../config';

const num = (v) => known(v) ? v.toLocaleString('ru-RU', { maximumFractionDigits: 1 }) : '—';

export default function TechCard({ dish }) {
  const rows = dish.ingredients;
  const hasBrutto = rows.some((r) => known(r.brutto));
  const hasPrice = rows.some((r) => known(r.price));
  const profit = known(dish.menuPrice) && known(dish.cost) ? dish.menuPrice - dish.cost : null;
  const margin = profit != null && dish.menuPrice ? Math.round(profit / dish.menuPrice * 1000) / 10 : null;
  const sum = (key) => rows.reduce((s, r) => s + (known(r[key]) ? r[key] : 0), 0);
  const cols = 1 + (hasBrutto ? 1 : 0) + 1 + (hasPrice ? 1 : 0);

  return (
    <section className="tech">
      <h3>Технологическая карта</h3>
      <dl className="facts">
        <div><dt>Время приготовления</dt><dd>{fmt(dish.timeMin, 'мин')}</dd></div>
        <div><dt>{dish.portionUnit === 'мл' ? 'Объём порции' : 'Выход готовой порции'}</dt><dd>{fmt(dish.portionG, dish.portionUnit || 'г')}</dd></div>
        <div><dt>Себестоимость порции</dt><dd>{fmt(dish.cost, CURRENCY)}</dd></div>
        <div><dt>Цена продажи</dt><dd>{fmt(dish.menuPrice, CURRENCY)}</dd></div>
        <div><dt>Валовая прибыль</dt><dd>{fmt(profit, CURRENCY)}</dd></div>
        <div><dt>Валовая маржинальность</dt><dd>{known(margin) ? `${margin.toLocaleString('ru-RU', { maximumFractionDigits: 1 })} %` : 'Не указано'}</dd></div>
      </dl>
      <p className="muted small">
        {dish.recipeSource === 'techcard'
          ? 'Себестоимость — сумма расчётных цен ингредиентов по рознице Казахстана. В технологических картах цен не было. Оплата труда, энергия, упаковка и аренда не включены. Прибыль = цена продажи − себестоимость. Маржинальность = прибыль / цена продажи × 100%.'
          : 'Себестоимость указана ориентировочно: расчётная стоимость продуктов на одну порцию. Не включает оплату труда, коммунальные расходы, упаковку и потери сверх рецептуры. Прибыль = цена продажи − себестоимость.'}
      </p>
      {dish.note && <p className="muted small">{dish.note}</p>}
      <h4>Ингредиенты на 1 порцию</h4>
      {dish.nutritionEstimated && dish.recipeSource !== 'techcard' && (
        <p className="muted small">Граммовки и пищевая ценность рассчитаны по примерной рецептуре: в исходном меню их не было.</p>
      )}
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Продукт</th>
              {hasBrutto && <th className="num">Брутто, г</th>}
              <th className="num">Нетто, {dish.portionUnit === 'мл' ? 'мл' : 'г'}</th>
              {hasPrice && <th className="num">Стоимость, {CURRENCY}</th>}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={cols} className="muted">Ингредиенты ещё не добавлены.</td></tr>}
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{r.name}</td>
                {hasBrutto && <td className="num">{num(r.brutto)}</td>}
                <td className="num">{num(r.grams)}</td>
                {hasPrice && <td className="num">{num(r.price)}</td>}
              </tr>
            ))}
          </tbody>
          {rows.length > 0 && rows.every((r) => known(r.grams)) && (
            <tfoot>
              <tr>
                <td>Всего сырья</td>
                {hasBrutto && <td className="num">{num(Math.round(sum('brutto') * 10) / 10)}</td>}
                <td className="num">{num(Math.round(sum('grams') * 10) / 10)}</td>
                {hasPrice && <td className="num">{num(sum('price'))}</td>}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
      <h4>Технология приготовления</h4>
      {dish.technology.length
        ? <ol className="steps">{dish.technology.map((s, i) => <li key={i}>{s}</li>)}</ol>
        : <p className="muted">Технология ещё не описана.</p>}
    </section>
  );
}
