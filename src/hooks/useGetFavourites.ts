import { useEffect, useMemo } from "react";
import { Favourite } from "../models/Favourite";
import { getUserId, hasRestrictionsInAPI } from "../utils/helpers";
import { useGetItems } from "./useGetItems";
import { useFavouritesContext } from "./useFavouritesContext";

interface UseGetFavouritesReturn {
  items: Favourite[];
  isLoading: boolean;
  isError: boolean;
}
export function useGetFavourites(): UseGetFavouritesReturn {
  const userId = useMemo(() => getUserId(), []);

  const { items, isLoading, isError, setPath } = useGetItems<Favourite>("", {
    sub_id: userId
  });

  const { setFavourites } = useFavouritesContext();

  useEffect(() => {
    if (hasRestrictionsInAPI()) return;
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
