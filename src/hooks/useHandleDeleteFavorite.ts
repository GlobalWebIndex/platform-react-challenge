import { useFavouritesContext } from "./useFavouritesContext";
import { useDeleteItem } from "./useDeleteItem";

interface HandleFavorite {
  isPending: boolean;
  handleDeleteFavourite: () => Promise<void>;
}

export function useHandleDeleteFavorite(catImageId: string): HandleFavorite {
  const { favourites, setFavourites } = useFavouritesContext();
  console.log("favourites: ", favourites);
  const favourite = favourites.find(
    (favourite) => favourite.image_id === catImageId
  );
  const { isPending, handleDeleteItem } = useDeleteItem(
    `favourites/${favourite?.id}`
  );

  async function handleDeleteFavourite(): Promise<void> {
    if (!catImageId || isPending) return;
    await handleDeleteItem().then(() => {
      if (setFavourites) {
        setFavourites(
          favourites.filter((favourite) => favourite.image_id !== catImageId)
        );
      }
    });
  }

  return { isPending, handleDeleteFavourite };
}
