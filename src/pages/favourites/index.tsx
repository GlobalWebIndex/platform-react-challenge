import { JSX } from "react";
import { useGetFavourites } from "../../hooks/useGetFavourites";
import MyModal from "../../components/MyModal";
import CatImageDetails from "../../components/CatImageDetails";
import styles from "./index.module.scss";
import { useModal } from "../../hooks/useModal";
import { CatImageList } from "../../components/CatImageList";

const Favourites = (): JSX.Element => {
  const { items, isLoading, isError } = useGetFavourites();

  const { selectedCatImageId, closeModal, openModal } = useModal({
    url: "/favourites"
  });

  return (
    <>
      <main
        className={styles.Favourites}
        aria-label="Favourites"
        aria-hidden={selectedCatImageId ? true : false}
      >
        <header>
          <h2>Favourites</h2>
        </header>
        {!isLoading && !isError && items.length === 0 && (
          <p>No favourites found.</p>
        )}
        {isError && (
          <p className={styles.error}>
            Something went wrong. Please try again later.
          </p>
        )}
        {isLoading || items.length > 0 ? (
          <CatImageList
            items={items.map((item) => item.image ?? { id: "", url: "" })}
            isLoading={isLoading}
            openModal={openModal}
          />
        ) : null}
      </main>
      {selectedCatImageId && (
        <MyModal closeModal={closeModal}>
          <CatImageDetails catImageId={selectedCatImageId} />
        </MyModal>
      )}
    </>
  );
};

export default Favourites;
