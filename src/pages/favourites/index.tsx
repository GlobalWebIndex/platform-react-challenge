import React, { JSX } from "react";
import { useGetItems } from "../../hooks/useGetItems";
import { getUserId } from "../../utils/helpers";
import { Favourite } from "../../models/Favourite";
import CatImageCard from "../../components/CatImageCard";
import FavouriteCard from "../../components/FavouriteCard";
import { usePostItem } from "../../hooks/usePostItem";

const Favourites = (): JSX.Element => {
  const { items, isLoading, setDynamicParams } = useGetItems<Favourite>(
    "favourites",
    {
      sub_id: getUserId()
    }
  );
  console.log("items: ", items);

  function removeFromFavourites(image_id: string): void {
    console.log("image_id: ", image_id);
  }
  return (
    <div>
      Favourites
      {items.map((item) => (
        <FavouriteCard
          key={item.id}
          item={item}
          onClickFunction={() => removeFromFavourites(item.image_id)}
        />
      ))}
    </div>
  );
};

export default Favourites;
