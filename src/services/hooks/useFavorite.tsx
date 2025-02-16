import { useState } from 'react';
import { FavoriteTypes } from '@interfaces/useFavoriteTypes';

/**
 * Custom hook for managing favorite items in localStorage.
 * @param {string} key - The key under which data is saved in localStorage.
 * @param {any} initialValue - The initial value (if no favorites in localStorage).
 */
function useFavorite(key = 'favorites', initialValue = []) {
  // Get the current favorites from localStorage
  const storedFavorites = localStorage.getItem(key);
  const parsedFavorites = storedFavorites ? JSON.parse(storedFavorites) : initialValue;

  // State to hold the favorites
  const [favorites, setFavorites] = useState(parsedFavorites);

  // Add a new item to the favorites
  const addFavorite = (item: FavoriteTypes) => {
    // Avoid duplicates by checking if the item is already in the list
    if (!favorites.some((e: FavoriteTypes) => e.id === item.id)) {
      const updatedFavorites = [...favorites, item];
      localStorage.setItem(key, JSON.stringify(updatedFavorites));
      setFavorites(updatedFavorites);
    }
  };

  // Remove an item from the favorites
  const removeFavorite = (item: FavoriteTypes) => {
    const updatedFavorites = favorites.filter((fav: FavoriteTypes) => fav !== item);
    localStorage.setItem(key, JSON.stringify(updatedFavorites));
    setFavorites(updatedFavorites);
  };

  // Check if an item is in the favorites
  const isFavorite = (item: FavoriteTypes) => {
    return favorites.some((e: FavoriteTypes) => e.id === item.id);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  };
}

export default useFavorite;
