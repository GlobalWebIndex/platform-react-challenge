import { createContext, useContext } from "react";
import type { CatImage } from "~/types";

interface RandomImagesContextType {
  data: CatImage[];
  error: any;
  isFetching: boolean;
  hasMore: boolean;
  loadMore: () => void;
}

export const randomImagesContext =
  createContext<RandomImagesContextType | null>(null);

export const useRandomImagesContext = () => {
  const value = useContext(randomImagesContext);

  if (!value) {
    throw new Error(
      "'useRandomImagesContext' must be used within a <RandomImagesContextProvider /> context component"
    );
  }

  return value;
};
