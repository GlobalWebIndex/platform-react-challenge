import { JSX, useEffect, useState } from "react";
import styles from "./index.module.scss";
import CatImageCard from "../../components/CatImageCard";
import { ParamsType } from "../../services/Service";
import MyModal from "../../components/MyModal";
import CatImageDetails from "../../components/CatImageDetails";
import { CatImage } from "../../models/CatImage";
import { useGetItems } from "../../hooks/useGetItems";
import { useNavigate, useParams } from "react-router-dom";
import { CustomPlaceholder } from "../../components/CustomPlaceholder";

const LandingPage = (): JSX.Element => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { items, isLoading, setDynamicParams } =
    useGetItems<CatImage>("images/search");

  const [selectedCatImageId, setSelectedCatImageId] = useState<string | null>(
    null
  );

  function closeModal(): void {
    setSelectedCatImageId(null);
    document.body.classList.remove("noScroll");
    navigate("/cat-images");
  }

  function openModal(catImageId: string): void {
    setSelectedCatImageId(catImageId);
    document.body.classList.add("noScroll");
    navigate(`/cat-images/${catImageId}`);
  }

  useEffect(() => {
    if (!id) return;
    setSelectedCatImageId(id);
  }, [id]);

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
