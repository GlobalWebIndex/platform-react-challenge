import { useEffect } from "react";
import { Favourite } from "../models/Favourite";
import { getUserId } from "../utils/helpers";
import { useGetItems } from "./useGetItems";
import { useFavouritesContext } from "./useFavouritesContext";

interface UseGetFavouritesReturn {
  items: Favourite[];
  isLoading: boolean;
  isError: boolean;
}
export function useGetFavourites(): UseGetFavouritesReturn {
  const { items, isLoading, isError, setPath } = useGetItems<Favourite>("", {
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
        setFavourites(items);
      }
    }
  }, [items, isLoading, setFavourites]);

  return {
    items,
    isLoading,
    isError
  };
}
