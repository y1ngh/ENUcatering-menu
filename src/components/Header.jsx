import React, { useState } from 'react';

const LINKS = [
  ['home', 'Главная'],
  ['menu', 'Меню'],
  ['categories', 'Категории'],
  ['kbju', 'КБЖУ'],
  ['about', 'О проекте'],
];

export default function Header({ page }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>Кейтеринговое меню</a>
        <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? 'Закрыть' : 'Разделы'}
        </button>
        <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label="Разделы сайта">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={page === id ? 'page' : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
