import { Link } from "react-router";
import type { CatImage } from "~/types";
import { getCatImageUrl } from "~/utils";
import { AspectRatioImage } from "../ui";

interface CatImageCardProps {
  image: {
    id: CatImage["id"];
    url: CatImage["url"];
    width?: CatImage["width"];
    height?: CatImage["height"];
  };
  imageRatio?: "4/3" | "16/9";
}

export const CatImageCard = ({ image, imageRatio }: CatImageCardProps) => (
  <Link
    to={getCatImageUrl(image.id)}
    preventScrollReset={true}
    className="relative rounded-md overflow-hidden shadow-sm bg-gray-200"
  >
    <AspectRatioImage
      image={image}
      ratio={imageRatio ?? "4/3"}
      alt={image.id}
    />
    <span className="absolute block inset-0 bg-amber-200 opacity-0 hover:opacity-25 transition transition-opacity"></span>
  </Link>
);
