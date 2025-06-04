import type { CatImage } from "~/types";
import { CatImageCard } from "./CatImageCard";

export const CatImageCardList = ({ images }: { images: CatImage[] }) => (
  <>
    {images.map((img) => (
      <CatImageCard key={img.id} image={img} />
    ))}
  </>
);
