import type { CatImage } from "~/types";

interface AspectRatioImageProps {
  ratio: "3/2" | "4/3" | "16/9";
  image: {
    id: CatImage["id"];
    url: CatImage["url"];
    width?: CatImage["width"];
    height?: CatImage["height"];
  };
  alt?: string;
}

export const AspectRatioImage = ({
  ratio,
  image,
  alt,
}: AspectRatioImageProps) => (
  <img
    src={image.url}
    alt={alt ?? ""}
    loading="lazy"
    width={image.width}
    height={image.height}
    className={`w-full h-auto object-cover aspect-${ratio}`}
  />
);
