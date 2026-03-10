import React, { useContext } from 'react';
import UserCard from '../components/UserCard';
import { FavoritesContext } from '../contexts/FavoritesContext';

function FavoritesPage() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <section className="favorites">
      <h2 className="favorites_title">Избранные пользователи ({favorites.length})</h2>

      {favorites.length === 0 && (
        <div className="favorites_empty">
          Пока список пуст. Вернитесь в каталог и добавьте пользователей в избранное.
        </div>
      )}

      {favorites.length > 0 && (
        <div className="catalog_grid">
          {favorites.map((user) => (
            <UserCard key={user.id} user={user} favoriteView />
          ))}
        </div>
      )}
    </section>
  );
}

export default FavoritesPage;
