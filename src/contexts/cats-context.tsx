"use client";
import React, { createContext, useContext, useState, useCallback } from "react";
import { fetchCatImages } from "@/utils/fetchers";
import { Cat } from "@/utils/mappers";

type CatsContextType = {
  cats: Cat[];
  fetchCats: (options?: {
    hasBreeds?: boolean;
    limit?: number;
  }) => Promise<void>;
  loading: boolean;
};

const CatsContext = createContext<CatsContextType | undefined>(undefined);

export const CatsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cats, setCats] = useState<Cat[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCats = useCallback(
    async (options?: { hasBreeds?: boolean; limit?: number }) => {
      setLoading(true);
      try {
        const { data, error } = await fetchCatImages(options || {});
        if (!data || error) {
          throw new Error("Failed to fetch cats");
        }
        setCats((prev) => [...prev, ...data]);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return (
    <CatsContext.Provider value={{ cats, fetchCats, loading }}>
      {children}
    </CatsContext.Provider>
  );
};

export const useCats = () => {
  const context = useContext(CatsContext);
  if (!context) {
    throw new Error("useCats must be used within a CatsProvider");
  }
  return context;
};
