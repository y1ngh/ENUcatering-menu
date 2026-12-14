import React from 'react';

// Если у блюда нет своей фотографии, показываем нейтральную заглушку, а не чужой снимок.
export default function Photo({ dish }) {
  if (dish.photo) return <img className="photo" src={dish.photo} alt={dish.name} />;
  return (
    <div className="photo placeholder">
      <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="32" cy="32" r="26" />
        <circle cx="32" cy="32" r="17" />
      </svg>
      <span>Фото пока нет</span>
    </div>
  );
}
