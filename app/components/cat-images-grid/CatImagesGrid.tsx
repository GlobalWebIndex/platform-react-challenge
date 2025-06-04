import { useRandomImagesContext } from "~/contexts";
import { CatImageCardList } from "./CatImageCardList";
import { CatImageCardListSkeleton } from "./CatImageCardListSkeleton";
import { CardGrid, LoadMoreButton } from "../ui";

export function CatImagesGrid() {
  const { data, error, hasMore, isFetching, loadMore } =
    useRandomImagesContext();

  return error ? (
    <p>
      An unexpected error occurred while loading cat images. Please{" "}
      <a href="" className="underline text-amber-500 hover:text-amber-600">
        refresh the page
      </a>{" "}
      or try again later.
    </p>
  ) : (
    <div className="flex flex-col gap-6">
      <CardGrid>
        {data && 0 < data.length ? (
          <CatImageCardList images={data} />
        ) : (
          <CatImageCardListSkeleton />
        )}
      </CardGrid>

      {hasMore && (
        <LoadMoreButton
          isDisabled={isFetching}
          isLoading={isFetching}
          onClick={loadMore}
        />
      )}
    </div>
  );
}
