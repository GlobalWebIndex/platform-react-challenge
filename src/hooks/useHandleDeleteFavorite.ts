import { useFavouritesContext } from "./useFavouritesContext";
import { useDeleteItem } from "./useDeleteItem";
import { useCallback } from "react";

interface HandleFavorite {
  isPending: boolean;
  handleDeleteFavourite: () => Promise<void>;
}

export function useHandleDeleteFavorite(catImageId: string): HandleFavorite {
  const { favourites, setFavourites } = useFavouritesContext();

  const favourite = favourites.find(
    (favourite) => favourite.image_id === catImageId
  );
  const { isPending, handleDeleteItem } = useDeleteItem(
    `favourites/${favourite?.id}`
  );

  const handleDeleteFavourite = useCallback(async (): Promise<void> => {
    if (!catImageId || isPending) return;
    try {
      await handleDeleteItem();
      if (setFavourites) {
        setFavourites((prev) =>
          prev.filter((favourite) => favourite.image_id !== catImageId)
        );
      }
    } catch (error) {
      console.error("Error deleting favourite: ", (error as Error).message);
    }
  }, [catImageId, handleDeleteItem, isPending, setFavourites]);

  return { isPending, handleDeleteFavourite };
}
