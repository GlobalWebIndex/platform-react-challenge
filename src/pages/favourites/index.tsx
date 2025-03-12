import { JSX } from "react";
import { useGetFavourites } from "../../hooks/useGetFavourites";
import MyModal from "../../components/MyModal";
import CatImageDetails from "../../components/CatImageDetails";
import styles from "./index.module.scss";
import { useModal } from "../../hooks/useModal";
import { CatImageList } from "../../components/CatImageList";

const Favourites = (): JSX.Element => {
  const { items, isLoading } = useGetFavourites();

  const { selectedCatImageId, closeModal, openModal } = useModal({
    url: "/favourites"
  });

  return (
    <main className={styles.Favourites}>
      <h2>Favourites</h2>
      <CatImageList
        items={items.map((item) => item.image ?? { id: "", url: "" })}
        isLoading={isLoading}
        openModal={openModal}
      />

      {selectedCatImageId && (
        <MyModal closeModal={closeModal}>
          <CatImageDetails catImageId={selectedCatImageId} />
        </MyModal>
      )}
    </main>
  );
};

export default Favourites;
