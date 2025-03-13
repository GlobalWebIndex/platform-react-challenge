import { JSX, ReactNode, useMemo, useState } from "react";
import { FavouritesContext } from "./favouritesContext";
import { Favourite } from "../models/Favourite";

export const FavouritesProvider = ({
  children
}: {
  children: ReactNode;
}): JSX.Element => {
  const [favourites, setFavourites] = useState<Favourite[]>([]);

  const value = useMemo(() => ({ favourites, setFavourites }), [favourites]);

  return (
    <FavouritesContext.Provider value={value}>
      {children}
    </FavouritesContext.Provider>
  );
};
