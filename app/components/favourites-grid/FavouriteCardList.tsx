import type { FavouriteCat } from "~/types";
import { FavouritesCard } from "./FavouritesCard";

interface FavouriteCardListProps {
  favourites: FavouriteCat[];
  onClickImage?: (image_id: string) => void;
}

export const FavouriteCardList = ({
  favourites,
  onClickImage,
}: FavouriteCardListProps) => (
  <>
    {favourites.map((favourite) => (
      <FavouritesCard
        key={favourite.id}
        favourite={favourite}
        onClickImage={onClickImage}
      />
    ))}
  </>
);
