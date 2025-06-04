import { createContext, useContext } from "react";
import type { FavouriteCat } from "~/types";

interface FavouritesContextType {
  data: FavouriteCat[];
  error: any;
  total: number | undefined;
  hasMore: boolean;
  removingFavourites: Set<number>;
  loadMore: () => void;
  isFavourite: (image_id: string) => boolean;
  toggleFavourite: (image_id: string) => void;
}

export const favouritesContext = createContext<FavouritesContextType | null>(
  null
);

export const useFavouritesContext = () => {
  const value = useContext(favouritesContext);

  if (!value) {
    throw new Error(
      "'useFavouritesContext' must be used within a <FavouritesContextProvider /> context component"
    );
  }

  return value;
};
