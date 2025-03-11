import { useContext } from "react";
import {
  FavouritesContext,
  FavouritesContextType
} from "../contexts/favouritesContext";

export function useFavouritesContext(): FavouritesContextType {
  const context = useContext(FavouritesContext);
  if (!context) {
    throw new Error("useFavourites must be used within a FavouritesProvider");
  }
  return context;
}
