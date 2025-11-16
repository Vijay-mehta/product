import { useState, useEffect } from "react";

const FAVORITES_KEY = "favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (stored) {
      try {
        const favoriteIds = JSON.parse(stored) as number[];
        setFavorites(favoriteIds);
      } catch (error) {
        console.error("Error parsing favorites from localStorage:", error);
      }
    }
  }, []);

  const toggleFavorite = (productId: number) => {
    setFavorites((prevFavorites) => {
      let newFavorites;
      if (prevFavorites.includes(productId)) {
        newFavorites = prevFavorites.filter((id) => id !== productId);
      } else {
        newFavorites = [...prevFavorites, productId];
      }

      localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
      return newFavorites;
    });
  };

  const bulkRemoveFavorites = (productIds: number[]) => {
    setFavorites((prevFavorites) => {
      const newFavorites = prevFavorites.filter(
        (id) => !productIds.includes(id)
      );
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
      return newFavorites;
    });
  };

  const isFavorite = (productId: number) => {
    return favorites.includes(productId);
  };

  return {
    favorites,
    isFavorite,
    toggleFavorite,
    bulkRemoveFavorites,
    favoritesCount: favorites.length,
  };
}
