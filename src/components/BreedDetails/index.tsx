import React, { JSX } from "react";
import styles from "./index.module.scss";
import { Breed } from "../../models/Breed";

const BreedDetails = ({ breeds }: { breeds: Breed[] }): JSX.Element => {
  return (
    <div>
      <p>
        Breed{breeds?.length === 1 ? "" : "s"}:{" "}
        {breeds?.map((breed) => breed.name)?.join(", ")}
      </p>
      <div className={styles.breed}>
        {breeds.map((breed, idx) => (
          <div key={breed.id}>
            <h2>{breed.name}</h2>
            <p>{breed.description}</p>
            <p>{breed.temperament}</p>
            <p>Origin: {breed.origin}</p>
            <p>Life span:{breed.life_span}</p>
            {idx !== breeds.length - 1 && <hr />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BreedDetails;
