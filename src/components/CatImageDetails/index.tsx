import React, { JSX } from "react";
import { CatImage } from "../../models/CatImage";
import { handleNonValidImage } from "../../utils/helpers";
import styles from "./index.module.scss";
import BreedDetails from "../BreedDetails";

const CatImageDetails = ({ catImage }: { catImage: CatImage }): JSX.Element => {
  if (!catImage) {
    return <div>No image selected</div>;
  }
  return (
    <article className={styles.CatImageDetails}>
      <img
        src={catImage?.url}
        alt={catImage?.id}
        aria-label={catImage?.id}
        onError={handleNonValidImage}
        className={styles.image}
      />

      <footer>
        <BreedDetails breeds={catImage?.breeds} />
      </footer>
    </article>
  );
};

export default CatImageDetails;
