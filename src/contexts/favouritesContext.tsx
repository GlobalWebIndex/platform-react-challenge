import { createContext } from "react";
import { Favourite } from "../models/Favourite";

export interface FavouritesContextType {
  favourites: Favourite[];
  setFavourites?: React.Dispatch<React.SetStateAction<Favourite[]>>;
}
export const FavouritesContext = createContext<FavouritesContextType>({
  favourites: []
});
