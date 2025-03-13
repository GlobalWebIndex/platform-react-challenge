import { JSX } from "react";
import { CatImage } from "../../models/CatImage";
import { handleNonValidImage, hasRestrictionsInAPI } from "../../utils/helpers";
import styles from "./index.module.scss";
import { useGetById } from "../../hooks/useGetById";
import { Link } from "react-router-dom";
import { useHandleAddFavorite } from "../../hooks/useHandleAddFavorite";
import { useHandleDeleteFavorite } from "../../hooks/useHandleDeleteFavorite";
import { CustomPlaceholder } from "../CustomPlaceholder";

function getIconAndLoading(
  isFavourite: boolean,
  isPending: boolean,
  isDeleting: boolean
): string {
  if (isPending || isDeleting) {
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
    useHandleAddFavorite(catImageId);

  const { isPending: isDeleting, handleDeleteFavourite } =
    useHandleDeleteFavorite(catImageId);

  function handleFavourite(): void {
    if (isFavourite) {
      handleDeleteFavourite();
    } else {
      handleAddFavourite();
    }
  }

  if (!catImageId) {
    return <div>No image selected</div>;
  }
  if (isLoading || !item?.id) {
    return <CustomPlaceholder />;
  }
  return (
    <article className={styles.CatImageDetails}>
      {!hasRestrictionsInAPI() && (
        <button
          className={`${styles.heartButton} ${isPending && styles.disabled}`}
          onClick={handleFavourite}
        >
          <img
            src={getIconAndLoading(isFavourite, isPending, isDeleting)}
            alt="heart"
            className={styles.heart}
          />
        </button>
      )}
      <figure>
        <img
          src={item?.url}
          alt={`Cat image with id ${item?.id}`}
          aria-label={`Cat image with id ${item?.id}`}
          onError={handleNonValidImage}
          className={styles.image}
        />
        {item?.breeds && item.breeds?.length > 0 && (
          <figcaption className={styles.breedContainer}>
            {item.breeds?.map((breed) => (
              <Link
                to={`/cat-breeds/${breed.id}`}
                className={styles.breed}
                key={breed.id}
              >
                {breed.name}
              </Link>
            ))}
          </figcaption>
        )}
      </figure>
    </article>
  );
};

export default CatImageDetails;
