import { JSX } from "react";
import CatImageCard from "../../components/CatImageCard";
import { useGetFavourites } from "../../hooks/useGetFavourites";
import { useFavouritesContext } from "../../hooks/useFavouritesContext";
import MyModal from "../../components/MyModal";
import CatImageDetails from "../../components/CatImageDetails";
import styles from "./index.module.scss";
import { useModal } from "../../hooks/useModal";

const Favourites = (): JSX.Element => {
  useGetFavourites();

  const { favourites: items } = useFavouritesContext();

  const { selectedCatImageId, closeModal, openModal } = useModal({
    url: "/favourites"
  });

  return (
    <div className={styles.Favourites}>
      <h2>Favourites</h2>
      <section className={styles.catImages}>
        {items.map((item) => (
          <CatImageCard
            key={item.id}
            catImage={
              item?.image ?? {
                id: "",
                url: ""
              }
            }
            onClickFunction={() => openModal(item.image?.id ?? "")}
          />
        ))}
      </section>
      {selectedCatImageId && (
        <MyModal closeModal={closeModal}>
          <CatImageDetails catImageId={selectedCatImageId} />
        </MyModal>
      )}
    </div>
  );
};

export default Favourites;
