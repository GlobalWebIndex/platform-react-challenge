import { Link } from "react-router";
import { useBreedsContext } from "~/contexts";
import { CardGrid, LoadMoreButton } from "../ui";
import { BreedCardListSkeleton } from "./BreedCardListSkeleton";
import { BreedCardList } from "./BreedCardList";

export function BreedsGrid() {
  const { data, error, hasMore, isFetching, loadMore } = useBreedsContext();

  return error ? (
    <p>
      An unexpected error occurred while loading breeds. Please{" "}
      <a href="" className="underline text-amber-500 hover:text-amber-600">
        refresh the page
      </a>{" "}
      or try again later.
    </p>
  ) : (
    <div className="flex flex-col gap-6">
      <CardGrid>
        {data ? <BreedCardList breeds={data} /> : <BreedCardListSkeleton />}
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
