import React from 'react';
import hero from '../photos/hero.jpg';
import { CATEGORIES } from '../data/categories';
import { DISHES } from '../data/dishes';

export default function Home() {
  const real = DISHES.filter((d) => !d.demo).length;
  const demo = DISHES.length - real;
  return (
    <div className="wrap hero">
      <div className="hero-text">
        <h1>Кейтеринговое меню</h1>
        <p className="lead">Вкус, технология и качество в каждой детали</p>
        <p>Электронный каталог блюд учебного проекта по ресторанному делу: описания, технологические карты и пищевая ценность в одном месте.</p>
        <a className="btn" href="#menu">Посмотреть меню</a>
        <dl className="counts">
          <div><dt>{real ? 'блюд в каталоге' : 'демо-примеры'}</dt><dd>{real || demo}</dd></div>
          <div><dt>категорий</dt><dd>{CATEGORIES.length}</dd></div>
          <div><dt>недель обучения</dt><dd>15</dd></div>
        </dl>
      </div>
      <figure className="hero-photo">
        <img src={hero} alt="Чашка эспрессо на блюдце с ложкой на деревянном столе" />
        <figcaption>Фото: Rachel Michetti, CC0</figcaption>
      </figure>
    </div>
  );
}
