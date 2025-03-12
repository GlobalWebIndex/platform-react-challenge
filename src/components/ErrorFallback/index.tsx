import { JSX } from "react";
import styles from "./index.module.scss";
import { FallbackProps } from "react-error-boundary";

export const ErrorFallback = ({
  error,
  resetErrorBoundary
}: FallbackProps): JSX.Element => {
  const errorLocal = typeof error === "string" ? { message: error } : error;

  return (
    <div className={styles.ErrorFallback} role="alert">
      <strong>Something went wrong:</strong>
      <p>{errorLocal.message}</p>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
};
