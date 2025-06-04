import { useState } from "react";
import { useFavouritesContext } from "~/contexts";
import { CatImageModal } from "../cat-image-modal";
import { CardGrid, LoadMoreButton } from "../ui";
import { FavouriteCardList } from "./FavouriteCardList";
import { FavouriteCardListSkeleton } from "./FavouriteCardListSkeleton";

export function FavouritesGrid() {
  const { data, error, hasMore, loadMore } = useFavouritesContext();

  const [imageId, setImageId] = useState<string | null>(null);

  return error ? (
    <p>
      An unexpected error occurred while loading favorites. Please{" "}
      <a href="" className="underline text-amber-500 hover:text-amber-600">
        refresh the page
      </a>{" "}
      or try again later.
    </p>
  ) : (
    <>
      <div className="flex flex-col gap-6">
        <CardGrid>
          {data && 0 < data.length ? (
            <FavouriteCardList
              favourites={data}
              onClickImage={(image_id: string) => setImageId(image_id)}
            />
          ) : (
            <FavouriteCardListSkeleton />
          )}
        </CardGrid>
        {hasMore && <LoadMoreButton onClick={loadMore} />}
      </div>
      {imageId && (
        <CatImageModal imageId={imageId} onClose={() => setImageId(null)} />
      )}
    </>
  );
}
