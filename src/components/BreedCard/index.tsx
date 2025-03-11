import { JSX } from "react";
import { Breed } from "../../models/Breed";
import styles from "./index.module.scss";

const BreedCard = ({
  breed,
  onClickFunction
}: {
  breed: Breed;
  onClickFunction: () => void;
}): JSX.Element => {
  return (
    <article className={styles.card} onClick={onClickFunction}>
      <nav className={styles.name}>{breed.name}</nav>
    </article>
  );
};

export default BreedCard;
