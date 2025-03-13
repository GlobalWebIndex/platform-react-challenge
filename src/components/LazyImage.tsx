import { JSX, useEffect, useRef, useState } from "react";
import { observerCardImage } from "../utils/observer";
import { CustomPlaceholder } from "./CustomPlaceholder";
import { handleNonValidImage } from "../utils/helpers";
interface LazyImageProps {
  src: string;
  alt: string;
  ariaLabel: string;
  onClickFunction: () => void;
  styles?: Record<string, string>;
}
export const LazyImage = ({
  src,
  alt = "",
  ariaLabel = "",
  onClickFunction,
  styles = {}
}: LazyImageProps): JSX.Element => {
  const imgRef = useRef<HTMLImageElement>(null);

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const imageElement = imgRef.current;
    if (!imageElement) {
      console.warn("Image ref is null, observer not attaching");
    }
    if (imageElement) {
      imageElement.dataset.src = src;
      observerCardImage.observe(imageElement);
    }
    return (): void => {
      if (imageElement) {
        observerCardImage.unobserve(imageElement);
      }
    };
  }, [src]);

  return (
    <div className="lazy-image-wrapper">
      {!isLoaded && <CustomPlaceholder />}
      <button
        onClick={onClickFunction}
        aria-label={ariaLabel}
        className={`${styles.imageWrapper} noStylesButton`}
      >
        <img
          ref={imgRef}
          data-src={src}
          alt={alt}
          aria-label={ariaLabel}
          onError={handleNonValidImage}
          onLoad={() => setIsLoaded(true)}
          // onClick={onClickFunction}
          className={styles.image}
        />
      </button>
    </div>
  );
};
