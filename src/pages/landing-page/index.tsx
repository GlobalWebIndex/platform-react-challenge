import { JSX } from "react";
import styles from "./index.module.scss";
import CatImageCard from "../../components/CatImageCard";
import { ParamsType } from "../../services/Service";
import MyModal from "../../components/MyModal";
import CatImageDetails from "../../components/CatImageDetails";
import { CatImage } from "../../models/CatImage";
import { useGetItems } from "../../hooks/useGetItems";
import { CustomPlaceholder } from "../../components/CustomPlaceholder";
import { useModal } from "../../hooks/useModal";

const LandingPage = (): JSX.Element => {
  const { items, isLoading, setDynamicParams } =
    useGetItems<CatImage>("images/search");

  const { selectedCatImageId, closeModal, openModal } = useModal({
    url: "/cat-images"
  });

  return (
    <main className={styles.LandingPage}>
      <section className={styles.catImages}>
        {items.map((item) => (
          <CatImageCard
            key={item.id}
            catImage={item}
            onClickFunction={() => openModal(item.id)}
          />
        ))}
        {isLoading ? (
          new Array(3).fill(0).map((__, idx) => <CustomPlaceholder key={idx} />)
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
      {selectedCatImageId && (
        <MyModal closeModal={closeModal}>
          <CatImageDetails catImageId={selectedCatImageId} />
        </MyModal>
      )}
    </main>
  );
};

export default LandingPage;
