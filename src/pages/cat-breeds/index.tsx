import React, { JSX, useEffect, useState } from "react";
import { Breed } from "../../models/Breed";
import { useGetItems } from "../../hooks/useGetItems";
import styles from "./index.module.scss";
import { ParamsType } from "../../services/Service";
import BreedCard from "../../components/BreedCard";
import MyModal from "../../components/MyModal";
import BreedDetails from "../../components/BreedDetails";
import { useNavigate, useParams } from "react-router-dom";

const CatBreeds = (): JSX.Element => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { items, isLoading, setDynamicParams } = useGetItems<Breed>("breeds");

  const [selectedBreedId, setSelectedBreedId] = useState<string>("");

  function closeModal(): void {
    setSelectedBreedId("");
    document.body.classList.remove("noScroll");
    navigate("/cat-breeds");
  }

  function openModal(breedId: string): void {
    setSelectedBreedId(breedId);
    document.body.classList.add("noScroll");
    navigate(`/cat-breeds/${breedId}`);
  }

  useEffect(() => {
    if (!id) return;
    setSelectedBreedId(id);
  }, [id]);

  return (
    <main className={styles.CatBreeds}>
      <header>
        <h2>Cat Breeds</h2>
      </header>
      <section
        className={styles.items}
        aria-label="Cat Breeds"
        role="list"
        aria-hidden={selectedBreedId ? true : false}
      >
        {items.map((item) => (
          <BreedCard
            key={item.id}
            breed={item}
            onClickFunction={() => openModal(item.id)}
          />
        ))}
        {isLoading ? (
          <p>Loading...</p>
        ) : (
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
        )}
      </section>
      {selectedBreedId && (
        <MyModal closeModal={closeModal}>
          <BreedDetails breedId={selectedBreedId} />
        </MyModal>
      )}
    </main>
  );
};

export default CatBreeds;
