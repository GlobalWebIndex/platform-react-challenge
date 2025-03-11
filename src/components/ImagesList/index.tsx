import React, { JSX } from "react";
import { CatImage } from "../../models/CatImage";
import { useGetItems } from "../../hooks/useGetItems";
import { handleNonValidImage } from "../../utils/helpers";
import styles from "./index.module.scss";
import { Breed } from "../../models/Breed";
import { useGetById } from "../../hooks/useGetById";

const ImagesList = ({ breedId }: { breedId: string }): JSX.Element => {
  const { items, isLoading, setDynamicParams } = useGetItems<CatImage>(
    "images/search",
    { breed_id: breedId, include_breeds: false }
  );

  const { item, isLoading: isLoadingItem } = useGetById<Breed>(
    `breeds/${breedId}`
  );
  console.log("item: ", item);
  return (
    <div>
      {item.name}
      {items.map((item) => (
        <img
          key={item.id}
          src={item.url}
          alt={item.id}
          aria-label={item.id}
          onError={handleNonValidImage}
          className={styles.image}
          loading="lazy"
        />
      ))}
    </div>
  );
};

export default ImagesList;
