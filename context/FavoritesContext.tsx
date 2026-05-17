import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Coffee } from '../constants/types';

interface FavoritesContextType {
  favorites: Coffee[];
  toggleFavorite: (coffee: Coffee) => void;
  isFavorite: (id: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<Coffee[]>([]);

  const toggleFavorite = (coffee: Coffee) => {
    setFavorites((prev) => {
      const exists = prev.find((f) => f.id === coffee.id);
      return exists ? prev.filter((f) => f.id !== coffee.id) : [...prev, coffee];
    });
  };

  const isFavorite = (id: string) => favorites.some((f) => f.id === id);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
};