import { useEffect, useState } from "react";
import { FavouriteBodyForSaving } from "../models/FavouriteBodyForSaving";
import { usePostItem } from "./usePostItem";
import { useFavouritesContext } from "./useFavouritesContext";
import { getUserId } from "../utils/helpers";

interface HandleFavorite {
  isFavourite: boolean;
  isPending: boolean;
  handleAddFavourite: () => Promise<void>;
}

export function useHandleFavorite(catImageId: string): HandleFavorite {
  const [isFavourite, setIsFavourite] = useState(false);

  const { isPending, saveItem } =
    usePostItem<FavouriteBodyForSaving>("favourites");

  const { favourites, setFavourites } = useFavouritesContext();

  async function handleAddFavourite(): Promise<void> {
    if (!catImageId || isPending) return;
    await saveItem({
      image_id: catImageId,
      sub_id: getUserId()
    }).then(() => {
      if (setFavourites) {
        setFavourites([...favourites, catImageId]);
      }
    });
  }

  useEffect(() => {
    if (!favourites || !favourites.length || !catImageId) return;
    if (favourites.includes(catImageId)) {
      setIsFavourite(true);
    }
  }, [catImageId, favourites]);

  return { isFavourite, isPending, handleAddFavourite };
}
