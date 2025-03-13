import { JSX } from "react";
import styles from "./index.module.scss";
import { handleNonValidImage, hasRestrictionsInAPI } from "../../utils/helpers";
import { Link, useLocation, useNavigate } from "react-router-dom";

export const Navbar = ({ openMenu }: { openMenu: () => void }): JSX.Element => {
  const navigate = useNavigate();
  const location = useLocation();

  function handleNavigateHome(): void {
    if (location.pathname !== "/cat-images") {
      navigate("/");
    }
  }

  return (
    <nav className={styles.navbar} data-testid="navbar">
      <button onClick={handleNavigateHome} className="noStylesButton">
        <img
          src="/cat-head-100.png"
          alt="Logo"
          aria-label="Logo"
          className={styles.logo}
          onError={handleNonValidImage}
        />
      </button>
      <h1 className={styles.title} onClick={handleNavigateHome}>
        Cat Lover
      </h1>
      <button
        className={`noStylesButton ${styles.menuButton}`}
        onClick={openMenu}
        aria-haspopup="true"
        aria-expanded="false"
      >
        <img
          src="/menu.svg"
          alt="Menu"
          aria-label="Menu"
          className={styles.menuIcon}
          onError={handleNonValidImage}
        />
      </button>
      <div className={styles.navItems}>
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
      </div>
    </nav>
  );
};
