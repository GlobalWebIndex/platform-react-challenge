import { createContext, useContext } from "react";
import type { CatBreed } from "~/types";

interface BreedsContextType {
  data: CatBreed[];
  error: any;
  hasMore: boolean;
  isFetching: boolean;
  loadMore: () => void;
}

export const breedsContext = createContext<BreedsContextType | null>(null);

export const useBreedsContext = () => {
  const value = useContext(breedsContext);

  if (!value) {
    throw new Error(
      "'useBreedsContext' must be used within a <BreedsContextProvider /> context component"
    );
  }

  return value;
};
