import { JSX } from "react";
import { CatImage } from "../../models/CatImage";
import { useGetItems } from "../../hooks/useGetItems";
import { handleNonValidImage } from "../../utils/helpers";
import styles from "./index.module.scss";
import { Breed } from "../../models/Breed";
import { useGetById } from "../../hooks/useGetById";
import { useNavigate } from "react-router-dom";
import { CustomPlaceholder } from "../CustomPlaceholder";

const BreedDetails = ({ breedId }: { breedId: string }): JSX.Element => {
  const { items, isLoading } = useGetItems<CatImage>("images/search", {
    breed_id: breedId,
    include_breeds: false
  });

  const { item, isLoading: isLoadingItem } = useGetById<Breed>(
    `breeds/${breedId}`
  );

  const navigate = useNavigate();

  function goToCatImages(catImageId: string): void {
    navigate(`/cat-images/${catImageId}`);
  }

  if (isLoading || isLoadingItem) {
    return (
      <article className={styles.BreedDetails}>
        <h3>Loading...</h3>
        {new Array(4).fill(0).map((__) => (
          <CustomPlaceholder />
        ))}
      </article>
    );
  }
  return (
    <article className={styles.BreedDetails}>
      <h3>{item.name} breed</h3>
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
    </article>
  );
};

export default BreedDetails;
