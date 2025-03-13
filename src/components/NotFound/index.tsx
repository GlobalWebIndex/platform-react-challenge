import { JSX } from "react";
import styles from "./index.module.scss";
import { useNavigate } from "react-router-dom";

const NotFound = (): JSX.Element => {
  const navigate = useNavigate();

  function goToHome(): void {
    navigate("/");
  }
  return (
    <div className={styles.NotFound}>
      <strong>Page not found!</strong>
      <button onClick={goToHome}>Go back</button>
    </div>
  );
};

export default NotFound;
