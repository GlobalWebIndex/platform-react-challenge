import { JSX, useState } from "react";
import styles from "./index.module.scss";
import { useGetCatImages } from "../../hooks/useGetCatImages";
import CatImageCard from "../../components/CatImageCard";
import { ParamsType } from "../../services/Service";
import MyModal from "../../components/MyModal";

const LandingPage = (): JSX.Element => {
  const { catImages, isLoading, setParams } = useGetCatImages();
  const [showModal, setShowModal] = useState(true);

  function closeModal(): void {
    setShowModal(false);
  }
  return (
    <main className={styles.LandingPage}>
      <section className={styles.catImages}>
        {catImages.map((catImage) => (
          <CatImageCard key={catImage.id} catImage={catImage} />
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
      {showModal && (
        <MyModal closeModal={closeModal}>
          <div>Modal</div>
        </MyModal>
      )}
    </main>
  );
};

export default LandingPage;
