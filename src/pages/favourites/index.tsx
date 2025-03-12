import { JSX, useEffect, useState } from "react";
import CatImageCard from "../../components/CatImageCard";
import { useGetFavourites } from "../../hooks/useGetFavourites";
import { useFavouritesContext } from "../../hooks/useFavouritesContext";
import { useNavigate, useParams } from "react-router-dom";
import MyModal from "../../components/MyModal";
import CatImageDetails from "../../components/CatImageDetails";
import styles from "./index.module.scss";

const Favourites = (): JSX.Element => {
  useGetFavourites();

  const { favourites: items } = useFavouritesContext();

  const { id } = useParams();
  const navigate = useNavigate();

  const [selectedCatImageId, setSelectedCatImageId] = useState<string | null>(
    null
  );

  function closeModal(): void {
    setSelectedCatImageId(null);
    document.body.classList.remove("noScroll");
    navigate("/favourites");
  }

  function openModal(catImageId: string): void {
    setSelectedCatImageId(catImageId);
    document.body.classList.add("noScroll");
    navigate(`/favourites/${catImageId}`);
  }

  useEffect(() => {
    if (!id) return;
    setSelectedCatImageId(id);
  }, [id]);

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
