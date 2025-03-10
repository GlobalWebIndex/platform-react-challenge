import { JSX } from "react";
import styles from "./index.module.scss";
import { CatImage } from "../../models/CatImage";
import { handleNonValidImage } from "../../utils/helpers";

const CatImageCard = ({
  catImage,
  setSelectedCatImage
}: {
  catImage: CatImage;
  setSelectedCatImage: (catImage: CatImage) => void;
}): JSX.Element => {
  function openModal(): void {
    setSelectedCatImage(catImage);
    document.body.classList.add("noScroll");
  }

  return (
    <div className={styles.CatImageCard}>
      <img
        src={catImage.url}
        alt={catImage.id}
        aria-label={catImage.id}
        onError={handleNonValidImage}
        className={styles.image}
        onClick={openModal}
      />
    </div>
  );
};
export default CatImageCard;
