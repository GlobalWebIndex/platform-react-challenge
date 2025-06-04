import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { toast, type ToastOptions } from "react-toastify";
import {
  deleteFavourite,
  getFavourite,
  getFavourites,
  postFavourite,
} from "~/api";
import { favouritesContext } from "~/contexts";
import type { FavouriteCat } from "~/types";

interface FavouritesContextProviderProps {
  children: React.ReactNode;
}

export function FavouritesContextProvider({
  children,
}: FavouritesContextProviderProps) {
  const queryClient = useQueryClient();

  const [data, setData] = useState<FavouriteCat[]>([]);
  const [error, setError] = useState();
  const [total, setTotal] = useState<number>();
  const [hasMore, setHasMore] = useState(false);
  const [removingFavourites, setRemovindFavourites] = useState(
    new Set<number>()
  );

  const page = useMemo(() => ({ current: 0, last: 0, limit: 10 }), []);

  const favouritesData = useMemo<Map<string, FavouriteCat>>(
    () => new Map(),
    []
  );

  function updateData() {
    setHasMore(() => page.current < page.last);
    setTotal(() => favouritesData.size);
    setData(() => {
      const ret = [];
      for (const fav of Array.from(favouritesData.values()).reverse()) {
        if (ret.length === (page.current + 1) * page.limit) {
          break;
        }
        ret.push(fav);
      }
      return ret;
    });
  }

  function loadMore() {
    if (page.current < page.last) {
      page.current++;
      updateData();
    }
  }

  async function initialLoad() {
    try {
      const result = await queryClient.fetchQuery({
        queryKey: ["favourites"],
        queryFn: () => getFavourites(1000),
      });

      result.data.reduce((acc, curr) => {
        acc.set(curr.image_id, curr);
        return acc;
      }, favouritesData);

      page.last = Math.ceil(result.data.length / page.limit) - 1;

      updateData();
    } catch (error: any) {
      setError(error);
    }
  }

  async function addToFavourites(image_id: string) {
    const toastMessage =
      "An error occurred while adding the image to favourites. Please try again later.";

    const toastOptions: ToastOptions = {
      autoClose: 5000,
      position: "bottom-center",
    };

    try {
      const result = await postFavourite(image_id);

      if ("SUCCESS" === result.message) {
        const newFavourite = await getFavourite(result.id);
        favouritesData.set(newFavourite.image_id, newFavourite);
        page.last = Math.ceil(favouritesData.size / page.limit) - 1;
        updateData();
      } else {
        toast.error(toastMessage, toastOptions);
      }
    } catch (error: any) {
      toast.error(toastMessage, toastOptions);
    }
  }

  async function removeFromFavourites(image_id: string) {
    const favourite = favouritesData.get(image_id);

    if (!favourite) {
      return;
    }

    const toastMessage =
      "An error occurred while removing the image from favourites. Please try again later.";

    const toastOptions: ToastOptions = {
      autoClose: 5000,
      position: "bottom-center",
    };

    setRemovindFavourites((prev) => {
      const newSet = new Set(prev);
      newSet.add(favourite.id);
      return newSet;
    });

    try {
      const result = await deleteFavourite(favourite.id);

      if ("SUCCESS" === result.message) {
        favouritesData.delete(image_id);
        page.last = Math.ceil(favouritesData.size / page.limit) - 1;
        page.current = Math.min(page.current, page.last);
        updateData();
      } else {
        toast.error(toastMessage, toastOptions);
      }

      setRemovindFavourites((prev) => {
        prev.delete(favourite.id);
        return new Set(prev);
      });
    } catch (error: any) {
      toast.error(toastMessage, toastOptions);

      setRemovindFavourites((prev) => {
        prev.delete(favourite.id);
        return new Set(prev);
      });
    }
  }

  const isFavourite = (image_id: string) => favouritesData.has(image_id);

  const toggleFavourite = (image_id: string) =>
    isFavourite(image_id)
      ? removeFromFavourites(image_id)
      : addToFavourites(image_id);

  useEffect(() => {
    initialLoad();
  }, []);

  const value = {
    data,
    error,
    total,
    hasMore,
    removingFavourites,
    loadMore,
    isFavourite,
    toggleFavourite,
  };

  return (
    <favouritesContext.Provider value={value}>
      {children}
    </favouritesContext.Provider>
  );
}
