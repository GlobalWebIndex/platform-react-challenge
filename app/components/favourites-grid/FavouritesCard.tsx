import { useEffect, useMemo, useState } from "react";
import { useFavouritesContext } from "~/contexts";
import type { FavouriteCat } from "~/types";
import { Button, Card, SpinnerIcon } from "../ui";

interface FavouritesCardProps {
  favourite: FavouriteCat;
  onClickImage?: (image_id: string) => void;
}

export function FavouritesCard({
  favourite,
  onClickImage,
}: FavouritesCardProps) {
  const { toggleFavourite, removingFavourites } = useFavouritesContext();

  const isRemoving = useMemo(
    () => removingFavourites.has(favourite.id),
    [removingFavourites]
  );

  return (
    <Card key={favourite.id}>
      <button
        title={`Image: ${favourite.id}`}
        className="relative block w-full rounded-t-md overflow-hidden bg-gray-200 aspect-16/9"
        onClick={
          onClickImage ? () => onClickImage(favourite.image_id) : undefined
        }
      >
        <img
          src={favourite.image.url}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <span className="absolute block inset-0 bg-amber-200 opacity-0 hover:opacity-25 transition transition-opacity"></span>
      </button>

      <div className="flex flex-wrap flex-row gap-4 justify-between sm:items-center px-4 py-3 text-sm bg-white transition transition-color group-hover:text-amber-500 border-t border-gray-200">
        <div>
          <div className="text-xs text-gray-500">Added:</div>
          {new Date(favourite.created_at).toLocaleString()}
        </div>
        <Button
          onClick={() => toggleFavourite(favourite.image_id)}
          isDisabled={isRemoving}
          className="inline-flex justify-center items-center min-w-20 min-h-9 px-3 py-2 rounded-md bg-amber-300 hover:bg-amber-400 text-center"
        >
          {isRemoving ? (
            <SpinnerIcon className="size-4 animate-spin" />
          ) : (
            <>Remove</>
          )}
        </Button>
      </div>
    </Card>
  );
}
