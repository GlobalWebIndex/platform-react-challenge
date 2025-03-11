import React, { JSX } from "react";
import { CatImage } from "../../models/CatImage";
import { useGetItems } from "../../hooks/useGetItems";
import { handleNonValidImage } from "../../utils/helpers";
import styles from "./index.module.scss";
import { Breed } from "../../models/Breed";

const ImagesList = ({ breed }: { breed: Breed }): JSX.Element => {
  const { items, isLoading, setDynamicParams } = useGetItems<CatImage>(
    "images/search",
    { breed_id: breed.id, include_breeds: false }
  );

  return (
    <div>
      {breed.name}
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
