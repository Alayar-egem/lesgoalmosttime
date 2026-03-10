import { createContext, useState } from 'react';

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  function addFavorite(user) {
    const foundUser = favorites.find((item) => item.id === user.id);

    if (foundUser) {
      return;
    }

    setFavorites([...favorites, user]);
  }

  function removeFavorite(id) {
    setFavorites(favorites.filter((item) => item.id !== id));
  }

  function isFavorite(id) {
    return favorites.some((item) => item.id === id);
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
