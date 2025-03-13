import { JSX } from "react";
import styles from "./index.module.scss";
import { handleNonValidImage } from "../../utils/helpers";
import { Favourite } from "../../models/Favourite";

const FavouriteCard = ({
  item,
  onClickFunction
}: {
  item: Favourite;
  onClickFunction: () => void;
}): JSX.Element => {
  return (
    <article className={styles.FavouriteCard}>
      <img
        src={item?.image?.url}
        alt="cat"
        aria-label="cat"
        onError={handleNonValidImage}
        className={styles.image}
        onClick={onClickFunction}
        loading="lazy"
      />
    </article>
  );
};
export default FavouriteCard;
