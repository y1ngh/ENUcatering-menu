import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import DishModal from './components/DishModal';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Categories from './pages/Categories';
import Nutrition from './pages/Nutrition';
import About from './pages/About';
import { DISHES } from './data/dishes';

const PAGES = ['home', 'menu', 'categories', 'kbju', 'about'];
const readHash = () => window.location.hash.slice(1);

export default function App() {
  const [hash, setHash] = useState(readHash);
  const [page, setPage] = useState(() => (PAGES.includes(readHash()) ? readHash() : readHash().startsWith('dish-') ? 'menu' : 'home'));
  const [filters, setFilters] = useState({ query: '', category: 'all', sort: 'name' });

  useEffect(() => {
    const onChange = () => {
      const h = readHash();
      setHash(h);
      if (PAGES.includes(h) || !h) { setPage(h || 'home'); window.scrollTo(0, 0); }
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  // Карточка блюда открывается поверх текущего раздела и имеет свою ссылку #dish-<id>.
  const dish = hash.startsWith('dish-') ? DISHES.find((d) => d.id === hash.slice(5)) : null;
  const open = (id) => { window.location.hash = `dish-${id}`; };
  const close = () => { window.location.hash = page; };
  const pick = (category) => { setFilters({ ...filters, query: '', category }); window.location.hash = 'menu'; };

  return (
    <>
      <Header page={page} />
      <main key={page}>
        {page === 'home' && <Home />}
        {page === 'menu' && <Menu filters={filters} setFilters={setFilters} onOpen={open} />}
        {page === 'categories' && <Categories onPick={pick} />}
        {page === 'kbju' && <Nutrition onOpen={open} />}
        {page === 'about' && <About />}
      </main>
      <footer className="wrap">Учебный проект по ресторанному делу</footer>
      {dish && <DishModal dish={dish} onClose={close} />}
    </>
  );
}
