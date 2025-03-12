import { JSX } from "react";
import styles from "./index.module.scss";
import { handleNonValidImage } from "../../utils/helpers";
import { useNavigate } from "react-router-dom";

export const Navbar = ({ openMenu }: { openMenu: () => void }): JSX.Element => {
  const navigate = useNavigate();

  function onClickFunction(): void {
    navigate("/");
  }

  return (
    <div className={styles.navbar}>
      <img
        src="/cat-head-100.png"
        alt="Cat head"
        aria-label="Cat head"
        className={styles.logo}
        onError={handleNonValidImage}
        onClick={onClickFunction}
        loading="lazy"
      />
      <h1 className={styles.title} onClick={onClickFunction}>
        Cat Lover
      </h1>
      <img
        src="/menu.svg"
        alt="Menu"
        aria-label="Menu"
        className={styles.menuIcon}
        onError={handleNonValidImage}
        onClick={openMenu}
        loading="lazy"
      />
    </div>
  );
};
