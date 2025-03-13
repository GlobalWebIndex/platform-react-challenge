import { JSX } from "react";
import styles from "./index.module.scss";
import { handleNonValidImage, hasRestrictionsInAPI } from "../../utils/helpers";
import { Link, useNavigate } from "react-router-dom";

export const Navbar = ({ openMenu }: { openMenu: () => void }): JSX.Element => {
  const navigate = useNavigate();

  function handleNavigateHome(): void {
    navigate("/");
  }

  return (
    <div className={styles.navbar}>
      <img
        src="/cat-head-100.png"
        alt="Logo"
        aria-label="Logo"
        className={styles.logo}
        onError={handleNonValidImage}
        onClick={handleNavigateHome}
      />
      <h1 className={styles.title} onClick={handleNavigateHome}>
        Cat Lover
      </h1>
      <img
        src="/menu.svg"
        alt="Menu"
        aria-label="Menu"
        className={styles.menuIcon}
        onError={handleNonValidImage}
        onClick={openMenu}
      />
      <nav className={styles.navItems}>
        <Link to="/cat-images" role="menuitem">
          Cat Images
        </Link>
        <Link to="/cat-breeds" role="menuitem">
          Cat Breeds
        </Link>
        {!hasRestrictionsInAPI() && (
          <Link to="/favourites" role="menuitem">
            Favourites
          </Link>
        )}
      </nav>
    </div>
  );
};
