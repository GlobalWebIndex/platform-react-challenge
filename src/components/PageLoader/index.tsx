import { JSX } from "react";
import styles from "./index.module.scss";

const PageLoader = (): JSX.Element => {
  return (
    <div className={styles.PageLoader} role="status" aria-live="polite">
      <strong>Loading...</strong>
      <img
        src="/icons/loading.svg"
        alt="loading"
        aria-hidden="true"
        className={styles.icon}
      />
    </div>
  );
};

export default PageLoader;
