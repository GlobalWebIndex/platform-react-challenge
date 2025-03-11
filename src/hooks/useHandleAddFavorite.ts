import { useEffect, useState } from "react";
import { FavouriteBodyForSaving } from "../models/FavouriteBodyForSaving";
import { usePostItem } from "./usePostItem";
import { useFavouritesContext } from "./useFavouritesContext";
import { getUserId } from "../utils/helpers";

interface FavouriteSaveResponse {
  id: number;
  message: string;
}

interface IUseHandleAddFavorite {
  isFavourite: boolean;
  isPending: boolean;
  handleAddFavourite: () => Promise<void>;
}

export function useHandleAddFavorite(
  catImageId: string
): IUseHandleAddFavorite {
  const [isFavourite, setIsFavourite] = useState(false);

  const { isPending, saveItem } = usePostItem<
    FavouriteBodyForSaving,
    FavouriteSaveResponse
  >("favourites");

  const { favourites, setFavourites } = useFavouritesContext();

  async function handleAddFavourite(): Promise<void> {
    if (!catImageId || isPending) return;
    await saveItem({
      image_id: catImageId,
      sub_id: getUserId()
    }).then((response) => {
      if (setFavourites) {
        setFavourites([
          ...favourites,
          {
            image_id: catImageId,
            id: response.id,
            sub_id: getUserId(),
            created_at: new Date().toISOString()
          }
        ]);
      }
    });
  }

  useEffect(() => {
    if (!favourites || !favourites.length || !catImageId) {
      setIsFavourite(false);
      return;
    }
    if (favourites.some((favourite) => favourite.image_id === catImageId)) {
      setIsFavourite(true);
    }
  }, [catImageId, favourites]);

  return { isFavourite, isPending, handleAddFavourite };
}
