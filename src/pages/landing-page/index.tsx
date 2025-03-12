import { JSX } from "react";
import styles from "./index.module.scss";
import MyModal from "../../components/MyModal";
import CatImageDetails from "../../components/CatImageDetails";
import { CatImage } from "../../models/CatImage";
import { useGetItems } from "../../hooks/useGetItems";
import { useModal } from "../../hooks/useModal";
import { CatImageList } from "../../components/CatImageList";

const LandingPage = (): JSX.Element => {
  const { items, isLoading, setDynamicParams } =
    useGetItems<CatImage>("images/search");

  const { selectedCatImageId, closeModal, openModal } = useModal({
    url: "/cat-images"
  });

  return (
    <main className={styles.LandingPage}>
      <h2>Cat Images</h2>
      <CatImageList
        items={items}
        isLoading={isLoading}
        setDynamicParams={setDynamicParams}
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

export default LandingPage;
