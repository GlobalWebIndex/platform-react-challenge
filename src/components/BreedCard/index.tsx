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
    <button className={styles.BreedCard} onClick={onClickFunction}>
      <h3 className={styles.name}>{breed.name}</h3>
    </button>
  );
};

export default BreedCard;
