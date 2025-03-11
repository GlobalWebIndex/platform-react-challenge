import { createContext } from "react";
import { Favourite } from "../models/Favourite";

export interface FavouritesContextType {
  favourites: Favourite[];
  setFavourites?: (favourites: Favourite[]) => void;
}
export const FavouritesContext = createContext<FavouritesContextType>({
  favourites: []
});
