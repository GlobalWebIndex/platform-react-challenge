import { JSX } from "react";
import styles from "./index.module.scss";
import { Link } from "react-router-dom";

export const NavbarMenu = ({
  closeModal
}: {
  closeModal: () => void;
}): JSX.Element => {
  return (
    <div className={styles.NavbarMenu}>
      <Link to="/cat-images" onClick={closeModal}>
        Cat Images
      </Link>
      <Link to="/cat-breeds" onClick={closeModal}>
        Cat Breeds
      </Link>
      <Link to="/favourites" onClick={closeModal}>
        Favourites
      </Link>
    </div>
  );
};
