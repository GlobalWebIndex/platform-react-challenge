import { FC } from "react";
import styles from "./index.module.scss";
import { handleNonValidImage } from "../../utils/helpers";

export const Navbar: FC<{ openMenu: () => void }> = ({ openMenu }) => {
  return (
    <div className={styles.navbar}>
      <img
        src="/cat-head-100.png"
        alt="Cat head"
        aria-label="Cat head"
        className={styles.logo}
        onError={handleNonValidImage}
        // onClick={onClickFunction}
        loading="lazy"
      />
      <h1 className={styles.title}>Cat Lover</h1>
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
