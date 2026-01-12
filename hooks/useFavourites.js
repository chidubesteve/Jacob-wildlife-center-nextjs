import { useState, useEffect } from 'react';

const FAVOURITES_KEY = 'jacob-wildlife-favourites';

export const useFavourites = () => {
  const [favourites, setFavourites] = useState(() => {
    try {
      const stored = localStorage.getItem(FAVOURITES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
    } catch (error) {
      console.error('Failed to save favourites to localStorage:', error);
    }
  }, [favourites]);

  const toggleFavourite = (animalId) => {
    setFavourites((prev) =>
      prev.includes(animalId)
        ? prev.filter((id) => id !== animalId)
        : [...prev, animalId]
    );
  };

  const isFavourite = (animalId) => favourites.includes(animalId);
  const clearFavourites = () => setFavourites([]);

  return {
    favourites,
    toggleFavourite,
    isFavourite,
    clearFavourites,
  };
};
