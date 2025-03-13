import { JSX } from "react";
import styles from "./index.module.scss";
import MyModal from "../../components/MyModal";
import CatImageDetails from "../../components/CatImageDetails";
import { CatImage } from "../../models/CatImage";
import { useGetItems } from "../../hooks/useGetItems";
import { useModal } from "../../hooks/useModal";
import { CatImageList } from "../../components/CatImageList";

const LandingPage = (): JSX.Element => {
  const { items, isLoading, isError, setDynamicParams } =
    useGetItems<CatImage>("images/search");

  const { selectedCatImageId, closeModal, openModal } = useModal({
    url: "/cat-images"
  });

  return (
    <>
      <main
        className={styles.LandingPage}
        aria-label="Cat Images"
        aria-hidden={selectedCatImageId ? true : false}
        data-testid="landing-page"
      >
        <header>
          <h2>Cat Images</h2>
        </header>
        {!isLoading && !isError && items.length === 0 && (
          <p>No cat images found. Please try again later.</p>
        )}
        {isError && (
          <p className={styles.error}>
            Something went wrong. Please try again later.
          </p>
        )}

        <CatImageList
          items={items}
          isLoading={isLoading}
          setDynamicParams={setDynamicParams}
          openModal={openModal}
        />
      </main>
      {selectedCatImageId && (
        <MyModal closeModal={closeModal}>
          <CatImageDetails catImageId={selectedCatImageId} />
        </MyModal>
      )}
    </>
  );
};

export default LandingPage;
