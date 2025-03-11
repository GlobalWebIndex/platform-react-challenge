import { FC, ReactNode, useState } from "react";
import { FavouritesContext } from "./favouritesContext";

export const FavouritesProvider: FC<{ children: ReactNode }> = ({
  children
}) => {
  const [favourites, setFavourites] = useState<string[]>([]);
  return (
    <FavouritesContext.Provider value={{ favourites, setFavourites }}>
      {children}
    </FavouritesContext.Provider>
  );
};
