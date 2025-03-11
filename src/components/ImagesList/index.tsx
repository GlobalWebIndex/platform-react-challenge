import { JSX } from "react";
import { CatImage } from "../../models/CatImage";
import { useGetItems } from "../../hooks/useGetItems";
import { handleNonValidImage } from "../../utils/helpers";
import styles from "./index.module.scss";
import { Breed } from "../../models/Breed";
import { useGetById } from "../../hooks/useGetById";
import { useNavigate } from "react-router-dom";

const ImagesList = ({ breedId }: { breedId: string }): JSX.Element => {
  const { items, isLoading, setDynamicParams } = useGetItems<CatImage>(
    "images/search",
    { breed_id: breedId, include_breeds: false }
  );

  const { item, isLoading: isLoadingItem } = useGetById<Breed>(
    `breeds/${breedId}`
  );

  const navigate = useNavigate();

  function goToCatImages(catImageId: string): void {
    navigate(`/cat-images/${catImageId}`);
  }
  console.log("item: ", item);
  return (
    <div>
      <strong>{item.name} breed</strong>
      <p>{item.description}</p>
      {items.map((item) => (
        <img
          key={item.id}
          src={item.url}
          alt={item.id}
          aria-label={item.id}
          onError={handleNonValidImage}
          className={styles.image}
          loading="lazy"
          onClick={() => goToCatImages(item.id)}
        />
      ))}
    </div>
  );
};

export default ImagesList;
