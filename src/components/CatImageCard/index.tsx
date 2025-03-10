import { JSX } from "react";
import styles from "./index.module.scss";
import { CatImage } from "../../models/CatImage";
import { handleNonValidImage } from "../../utils/helpers";

const CatImageCard = ({ catImage }: { catImage: CatImage }): JSX.Element => {
  return (
    <div className={styles.CatImageCard}>
      <img
        src={catImage.url}
        alt={catImage.id}
        aria-label={catImage.id}
        onError={handleNonValidImage}
        className={styles.CatImageCard__image}
      />
    </div>
  );
};
export default CatImageCard;
