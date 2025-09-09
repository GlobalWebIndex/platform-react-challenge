"use client";
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";
import {
  getFavorites,
  addToFavorites,
  removeFromFavorites,
} from "@/utils/fetchers";
import { Cat } from "@/utils/mappers";

type FavesContextType = {
  favorites: Cat[];
  fetchFavorites: (options?: {
    hasBreeds?: boolean;
    limit?: number;
  }) => Promise<void>;
  loading: boolean;
  addFavorite: (catId: string) => Promise<void>;
  removeFavorite: (favId: number) => Promise<void>;
};

const FavoritesContext = createContext<FavesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [favorites, setFavorites] = useState<Cat[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchFavorites = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await getFavorites();
      if (!data || error) {
        throw new Error("Failed to fetch favorites");
      }
      setFavorites(data);
    } finally {
      setLoading(false);
    }
  }, []);

  const addFavorite = useCallback(
    async (catId: string) => {
      setLoading(true);

      await addToFavorites(catId);
      await fetchFavorites();
    },
    [fetchFavorites],
  );

  const removeFavorite = useCallback(
    async (favId: number) => {
      setLoading(true);

      await removeFromFavorites(favId);
      await fetchFavorites();
    },
    [fetchFavorites],
  );

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        fetchFavorites,
        addFavorite,
        removeFavorite,
        loading,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
};
