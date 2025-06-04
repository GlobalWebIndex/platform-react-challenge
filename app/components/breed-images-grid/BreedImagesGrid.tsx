import { useCatBreedImages } from "~/hooks";
import { CatImageCardList, CatImageCardListSkeleton } from "../cat-images-grid";

interface BreedImagesGridProps {
  breedId: string;
}

export function BreedImagesGrid({ breedId }: BreedImagesGridProps) {
  const { data, error, isFetched, isFetching } = useCatBreedImages(breedId);

  return (
    <div className="p-6">
      {!error && ((isFetching && !isFetched) || (data && 0 < data.length)) && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {isFetching && !isFetched && <CatImageCardListSkeleton length={4} />}
          {data && 0 < data.length && <CatImageCardList images={data} />}
        </div>
      )}

      {error || (data && 0 === data.length) ? (
        <div className="flex justify-center items-center min-h-39 text-center">
          {error ? (
            <p>
              An unexpected error occurred while loading breed images. <br />
              Please{" "}
              <a
                href=""
                className="underline text-amber-500 hover:text-amber-600"
              >
                refresh the page
              </a>{" "}
              or try again later.
            </p>
          ) : (
            <p className="text-gray-400">No images found</p>
          )}
        </div>
      ) : null}
    </div>
  );
}
