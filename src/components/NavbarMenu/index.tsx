import { JSX } from "react";
import styles from "./index.module.scss";
import { Link } from "react-router-dom";
import { hasRestrictionsInAPI } from "../../utils/helpers";

export const NavbarMenu = ({
  closeModal
}: {
  closeModal: () => void;
}): JSX.Element => {
  return (
    <div className={styles.NavbarMenu} role="menu">
      <Link to="/cat-images" onClick={closeModal} role="menuitem">
        Cat Images
      </Link>
      <Link to="/cat-breeds" onClick={closeModal} role="menuitem">
        Cat Breeds
      </Link>
      {!hasRestrictionsInAPI() && (
        <Link to="/favourites" onClick={closeModal} role="menuitem">
          Favourites
        </Link>
      )}
    </div>
  );
};
