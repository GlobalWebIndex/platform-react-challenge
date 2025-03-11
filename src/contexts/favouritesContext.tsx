import { createContext } from "react";

export interface FavouritesContextType {
  favourites: string[];
  setFavourites?: (favourites: string[]) => void;
}
export const FavouritesContext = createContext<FavouritesContextType>({
  favourites: []
});
