import React, { JSX, useState } from "react";
import { Breed } from "../../models/Breed";
import { useGetItems } from "../../hooks/useGetItems";
import styles from "./index.module.scss";
import { ParamsType } from "../../services/Service";
import BreedCard from "../../components/BreedCard";
import MyModal from "../../components/MyModal";
import ImagesList from "../../components/ImagesList";

const CatBreeds = (): JSX.Element => {
  const { items, isLoading, setDynamicParams } = useGetItems<Breed>("breeds");

  const [selectedItem, setSelectedItem] = useState<Breed | null>(null);

  console.log("items: ", items);

  function closeModal(): void {
    setSelectedItem(null);
    document.body.classList.remove("noScroll");
  }

  return (
    <main className={styles.CatBreeds}>
      <section className={styles.items}>
        {items.map((item) => (
          <BreedCard
            key={item.id}
            breed={item}
            setSelectedItem={setSelectedItem}
          />
        ))}
        {isLoading && <p>Loading...</p>}

        <button
          className={styles.loadMoreButton}
          onClick={() =>
            setDynamicParams((prevParams: Partial<ParamsType>) => ({
              ...prevParams,
              page: (prevParams.page ?? 0) + 1
            }))
          }
        >
          Load More
        </button>
      </section>
      {selectedItem && (
        <MyModal closeModal={closeModal}>
          <ImagesList breed={selectedItem} />
        </MyModal>
      )}
    </main>
  );
};

export default CatBreeds;
