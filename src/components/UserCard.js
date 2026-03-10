import React, { useContext } from 'react';
import { FavoritesContext } from '../contexts/FavoritesContext';

function UserCard({ user, favoriteView = false }) {
  const { addFavorite, removeFavorite, isFavorite } = useContext(FavoritesContext);
  const favorite = isFavorite(user.id);

  return (
    <article className="user-card">
        <img
          className="user-card_avatar"
          src={user.image}
          alt={`${user.firstName} ${user.lastName}`}
        />

        <div className="user-card_identity">
          <h2 className="user-card_name">
            {user.firstName} {user.lastName}
          </h2>
          <p className="user-card_email">{user.email}</p>
        </div>

      <div className="user-card_meta">
          <p>Возраст</p>
          <p>{user.age}</p>

  
          <p>Телефон</p>
          <p>{user.phone}</p>

          <p>Город</p>
          <p>{user.address.city}</p>
      </div>

      <button
        type="button"
        onClick={() => {
          if (favorite) {
            removeFavorite(user.id);
          } else {
            addFavorite(user);
          }
        }}
      >
        ★
      </button>
    </article>
  );
}

export default UserCard;
