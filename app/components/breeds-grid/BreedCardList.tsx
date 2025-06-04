import { Link } from "react-router";
import type { CatBreed } from "~/types";
import { getBreedUrl } from "~/utils";
import { AspectRatioImage } from "../ui";

export const BreedCardList = ({ breeds }: { breeds: CatBreed[] }) => (
  <>
    {breeds?.map((breed) => (
      <Link
        key={breed.id}
        to={getBreedUrl(breed.id)}
        preventScrollReset={true}
        className="group relative flex flex-col rounded-md overflow-hidden shadow-sm"
      >
        <div className="relative grow bg-gray-200">
          {breed.image && (
            <AspectRatioImage
              image={breed.image}
              ratio="16/9"
              alt={`${breed.name} image`}
            />
          )}
          <div className="absolute inset-0 bg-amber-200 opacity-0 group-hover:opacity-25 transition transition-opacity"></div>
        </div>
        <div className="p-4 bg-white transition transition-color group-hover:text-amber-500 border-t border-gray-200">
          {breed.name}
        </div>
      </Link>
    ))}
  </>
);
