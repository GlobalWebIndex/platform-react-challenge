import { useEffect } from "react";
import { data as reactRouterData, useNavigate } from "react-router";
import { useFavouritesContext } from "~/contexts";
import { useCatImage } from "~/hooks";
import { getBreedUrl } from "~/utils";
import { HeartIconOutline, HeartIconSolid, Modal } from "../ui";

interface CatImageModalProps {
  imageId: string;
  onClose?: () => void;
}

export function CatImageModal({ imageId, onClose }: CatImageModalProps) {
  const navigate = useNavigate();
  const { data, error } = useCatImage(imageId);
  const { isFavourite, toggleFavourite } = useFavouritesContext();

  useEffect(() => {
    if (!error) {
      return;
    }

    if (500 <= error.status) {
      throw reactRouterData(
        error.statusText ||
          "An error occurred while processing the request. Please try again later.",
        { status: error.status }
      );
    }

    if (400 <= error.status) {
      throw reactRouterData(
        error.statusText || "The requested image could not be found.",
        { status: error.status }
      );
    }

    throw reactRouterData(error.statusText, { status: error.status });
  }, [error]);

  return (
    data && (
      <Modal closeButtonTheme="light" onClose={onClose}>
        {data ? (
          <div className="relative">
            <img
              src={data.url}
              alt=""
              loading="lazy"
              width={data.width}
              height={data.height}
              className="w-full h-auto"
            />
            <div className="absolute top-1 left-1">
              {isFavourite(data.id) ? (
                <button
                  title="Remove from favourites"
                  className="flex flex-wrap justify-center items-center w-10 h-10 rounded-full bg-amber-400 hover:bg-amber-300"
                  onClick={() => toggleFavourite(data.id)}
                >
                  <HeartIconSolid className="size-5 text-white" />
                </button>
              ) : (
                <button
                  title="Add to favourites"
                  className="flex flex-wrap justify-center items-center w-10 h-10 rounded-full bg-black/48 hover:bg-black/68"
                  onClick={() => toggleFavourite(data.id)}
                >
                  <HeartIconOutline className="size-5 text-white" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="aspect-16/9 bg-gray-200"></div>
        )}

        {data?.breeds && 0 < data.breeds.length && (
          <div className="flex flex-col gap-4 p-4 border-t border-gray-200">
            {data.breeds.map((breed) => (
              <div
                key={breed.id}
                className="flex flex-wrap justify-between items-center gap-4 p-4 rounded-sm border border-gray-300 bg-gray-200"
              >
                <span>{breed.name}</span>
                <button
                  title="View more"
                  className="w-auto text-sm rounded-md px-2 py-2 bg-amber-300 hover:bg-amber-400"
                  onClick={() => navigate(getBreedUrl(breed.id))}
                >
                  View more
                </button>
              </div>
            ))}
          </div>
        )}
      </Modal>
    )
  );
}
