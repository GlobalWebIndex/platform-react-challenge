import { JSX } from "react";
import { CatImage } from "../../models/CatImage";
import { handleNonValidImage } from "../../utils/helpers";
import styles from "./index.module.scss";
import { useGetById } from "../../hooks/useGetById";
import { Link } from "react-router-dom";
import { useHandleFavorite } from "../../hooks/useHandleFavorite";

function getIconAndLoading(isFavourite: boolean, isPending: boolean): string {
  if (isPending) {
    return "/icons/loading.svg";
  }
  return isFavourite ? "/icons/heart-filled.svg" : "/icons/heart-empty.svg";
}
const CatImageDetails = ({
  catImageId
}: {
  catImageId: string;
}): JSX.Element => {
  const { item, isLoading } = useGetById<CatImage>(`images/${catImageId}`);
  const { isFavourite, isPending, handleAddFavourite } =
    useHandleFavorite(catImageId);

  if (!catImageId) {
    return <div>No image selected</div>;
  }
  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <article className={styles.CatImageDetails}>
      <div
        className={`${styles.heartContainer} ${isPending && styles.disabled}`}
        onClick={handleAddFavourite}
      >
        <img
          src={getIconAndLoading(isFavourite, isPending)}
          alt="heart"
          className={styles.heart}
        />
      </div>
      <img
        src={item?.url}
        alt={item?.id}
        aria-label={item?.id}
        onError={handleNonValidImage}
        className={styles.image}
      />

      <footer className={styles.breedContainer}>
        {item.breeds?.map((breed) => (
          <Link
            to={`/cat-breeds/${breed.id}`}
            className={styles.breed}
            key={breed.id}
          >
            {breed.name}
          </Link>
        ))}
      </footer>
    </article>
  );
};

export default CatImageDetails;
