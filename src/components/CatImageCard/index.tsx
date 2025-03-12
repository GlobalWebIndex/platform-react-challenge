import { JSX } from "react";
import styles from "./index.module.scss";
import { CatImage } from "../../models/CatImage";
import { LazyImage } from "../LazyImage";
import { ErrorFallback } from "../ErrorFallback";
import { ErrorBoundary } from "react-error-boundary";

interface CatImageCardProps {
  catImage: CatImage;
  onClickFunction: () => void;
}
const CatImageCardNoErrorBoundary = ({
  catImage,
  onClickFunction
}: CatImageCardProps): JSX.Element => {
  if (catImage.id === "testing error") {
    throw new Error("Testing error");
  }
  return (
    <LazyImage
      src={catImage.url}
      alt={`Cat image with id ${catImage.id}`}
      ariaLabel={`Cat image with id ${catImage.id}`}
      onClickFunction={onClickFunction}
      styles={styles}
    />
  );
};
const CatImageCard = (props: CatImageCardProps): JSX.Element => {
  return (
    <div className={styles.CatImageCard}>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <CatImageCardNoErrorBoundary {...props} />
      </ErrorBoundary>
    </div>
  );
};

export default CatImageCard;
