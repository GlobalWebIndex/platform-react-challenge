import { JSX } from "react";
import styles from "./index.module.scss";
import { CatImage } from "../../models/CatImage";
import { handleNonValidImage } from "../../utils/helpers";
import { useNavigate } from "react-router-dom";

const CatImageCard = ({
  catImage,
  setSelectedCatImageId
}: {
  catImage: CatImage;
  setSelectedCatImageId: (id: string) => void;
}): JSX.Element => {
  const navigate = useNavigate();

  function openModal(): void {
    setSelectedCatImageId(catImage.id);
    document.body.classList.add("noScroll");
    navigate(`/cat-images/${catImage.id}`);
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
        loading="lazy"
      />
    </div>
  );
};
export default CatImageCard;
