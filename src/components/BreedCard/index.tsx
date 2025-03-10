import React, { JSX } from "react";
import { Breed } from "../../models/Breed";
import styles from "./index.module.scss";

const BreedCard = ({
  breed,
  setSelectedItem
}: {
  breed: Breed;
  setSelectedItem: (breed: Breed) => void;
}): JSX.Element => {
  function openModal(): void {
    setSelectedItem(breed);
    document.body.classList.add("noScroll");
  }
  return (
    <article className={styles.card} onClick={openModal}>
      <nav className={styles.name}>{breed.name}</nav>
    </article>
  );
};

export default BreedCard;
