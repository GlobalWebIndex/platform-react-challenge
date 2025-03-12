import { JSX, ReactNode, useState } from "react";
import { FavouritesContext } from "./favouritesContext";
import { Favourite } from "../models/Favourite";

export const FavouritesProvider = ({
  children
}: {
  children: ReactNode;
}): JSX.Element => {
  const [favourites, setFavourites] = useState<Favourite[]>([]);
  return (
    <FavouritesContext.Provider value={{ favourites, setFavourites }}>
      {children}
    </FavouritesContext.Provider>
  );
};
