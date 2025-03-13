import styles from "./index.module.scss";
import CatImageCard from "../CatImageCard";
import { ParamsType } from "../../services/Service";
import { CustomPlaceholder } from "../CustomPlaceholder";
import { CatImage } from "../../models/CatImage";
import React, { JSX } from "react";

interface CatImageListProps {
  items: CatImage[];
  isLoading: boolean;
  setDynamicParams?: React.Dispatch<React.SetStateAction<Partial<ParamsType>>>;
  openModal: (catImageId: string) => void;
}

export const CatImageList = ({
  items,
  isLoading,
  setDynamicParams,
  openModal
}: CatImageListProps): JSX.Element => {
  return (
    <section className={styles.CatImageList} data-testid="cat-image-list">
      {items.map((item) => (
        <CatImageCard
          key={item.id}
          catImage={item}
          onClickFunction={() => openModal(item.id)}
        />
      ))}
      {isLoading &&
        new Array(4).fill(0).map((__, idx) => <CustomPlaceholder key={idx} />)}

      {!isLoading && items.length > 0 && setDynamicParams && (
        <button
          className={styles.LoadMoreButton}
          aria-label="Load more cat images"
          aria-pressed="false"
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
  );
};
