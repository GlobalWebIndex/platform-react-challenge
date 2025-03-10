import { JSX, useState } from "react";
import styles from "./index.module.scss";
import CatImageCard from "../../components/CatImageCard";
import { ParamsType } from "../../services/Service";
import MyModal from "../../components/MyModal";
import CatImageDetails from "../../components/CatImageDetails";
import { CatImage } from "../../models/CatImage";
import { useGetItems } from "../../hooks/useGetItems";

const LandingPage = (): JSX.Element => {
  const { items, isLoading, setParams } =
    useGetItems<CatImage>("images/search");

  const [selectedCatImage, setSelectedCatImage] = useState<CatImage | null>(
    null
  );

  function closeModal(): void {
    setSelectedCatImage(null);
    document.body.classList.remove("noScroll");
  }
  return (
    <main className={styles.LandingPage}>
      <section className={styles.catImages}>
        {items.map((catImage) => (
          <CatImageCard
            key={catImage.id}
            catImage={catImage}
            setSelectedCatImage={setSelectedCatImage}
          />
        ))}
        {isLoading && <p>Loading...</p>}

        <button
          className={styles.loadMoreButton}
          onClick={() =>
            setParams((prevParams: Partial<ParamsType>) => ({
              ...prevParams,
              page: (prevParams.page ?? 0) + 1
            }))
          }
        >
          Load More
        </button>
      </section>
      {selectedCatImage && (
        <MyModal closeModal={closeModal}>
          <CatImageDetails catImage={selectedCatImage} />
        </MyModal>
      )}
    </main>
  );
};

export default LandingPage;
