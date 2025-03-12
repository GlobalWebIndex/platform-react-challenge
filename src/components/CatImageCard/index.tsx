import { JSX } from "react";
import styles from "./index.module.scss";
import { CatImage } from "../../models/CatImage";
import { LazyImage } from "../LazyImage";

const CatImageCard = ({
  catImage,
  onClickFunction
}: {
  catImage: CatImage;
  onClickFunction: () => void;
}): JSX.Element => {
  return (
    <div className={styles.CatImageCard}>
      <LazyImage
        src={catImage.url}
        alt={`Cat image with id ${catImage.id}`}
        ariaLabel={`Cat image with id ${catImage.id}`}
        onClickFunction={onClickFunction}
        styles={styles}
      />
    </div>
  );
};
export default CatImageCard;
