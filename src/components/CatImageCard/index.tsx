import { JSX } from "react";
import styles from "./index.module.scss";
import { CatImage } from "../../models/CatImage";
import { handleNonValidImage } from "../../utils/helpers";

const CatImageCard = ({
  catImage,
  onClickFunction
}: {
  catImage: CatImage;
  onClickFunction: () => void;
}): JSX.Element => {
  return (
    <div className={styles.CatImageCard}>
      <img
        src={catImage.url}
        alt={catImage.id}
        aria-label={catImage.id}
        onError={handleNonValidImage}
        className={styles.image}
        onClick={onClickFunction}
        loading="lazy"
      />
    </div>
  );
};
export default CatImageCard;
