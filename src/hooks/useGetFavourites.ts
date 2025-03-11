import { useEffect } from "react";
import { Favourite } from "../models/Favourite";
import { getUserId } from "../utils/helpers";
import { useGetItems } from "./useGetItems";
import { useFavouritesContext } from "./useFavouritesContext";

export function useGetFavourites(): void {
  const { items, isLoading, setPath } = useGetItems<Favourite>("", {
    sub_id: getUserId()
  });

  const { setFavourites } = useFavouritesContext();

  useEffect(() => {
    if (!getUserId()) return;

    setPath("favourites");
  }, [setPath]);

  useEffect(() => {
    if (!isLoading && items.length) {
      if (setFavourites) {
        setFavourites(items.map((item) => item?.image_id));
      }
    }
  }, [items, isLoading, setFavourites]);
}
