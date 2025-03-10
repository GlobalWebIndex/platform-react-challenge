import { JSX } from "react";
import styles from "./index.module.scss";
import { useGetCatImages } from "../../hooks/useGetCatImages";
import CatImageCard from "../../components/CatImageCard";
import { ParamsType } from "../../services/Service";

const defaultLimit = 10;

const LandingPage = (): JSX.Element => {
  const { catImages, isLoading, setParams } = useGetCatImages();

  console.log("catImages: ", catImages);
  console.log("isLoading: ", isLoading);
  return (
    <main className={styles.LandingPage}>
      <h2>Cat Browser</h2>
      <section className={styles.catImages}>
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <>
            {catImages.map((catImage) => (
              <CatImageCard key={catImage.id} catImage={catImage} />
            ))}

            <button
              className={styles.loadMoreButton}
              onClick={() =>
                setParams((prevParams: Partial<ParamsType>) => ({
                  ...prevParams,
                  limit: (prevParams.limit ?? defaultLimit) + defaultLimit
                }))
              }
            >
              Load More
            </button>
          </>
        )}
      </section>
    </main>
  );
};

export default LandingPage;
