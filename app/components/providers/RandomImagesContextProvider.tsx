import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { getRandomImages } from "~/api";
import { randomImagesContext } from "~/contexts";
import type { CatImage } from "~/types";

interface RandomImagesContextProviderProps {
  children: React.ReactNode;
}

export function RandomImagesContextProvider({
  children,
}: RandomImagesContextProviderProps) {
  const queryClient = useQueryClient();

  const [data, setData] = useState<CatImage[]>([]);
  const [error, setError] = useState();
  const [hasMore, setHasMore] = useState(false);
  const [isFetching, setIsFetching] = useState(false);

  const page = useMemo(() => ({ current: -1, last: 999, limit: 10 }), []);

  const imageIds = useMemo(() => new Set<string>(), []);

  async function loadMore() {
    const nextPage = page.current + 1;

    if (isFetching || nextPage > page.last) {
      return;
    }

    setIsFetching(true);

    try {
      const result = await queryClient.fetchQuery({
        queryKey: ["random-images", page.limit, nextPage],
        queryFn: () => getRandomImages(page.limit, nextPage),
      });

      page.current = nextPage;

      setIsFetching(() => false);
      setHasMore(() => page.current < page.last);
      setData((prev) =>
        result.reduce((acc, curr) => {
          if (!imageIds.has(curr.id)) {
            imageIds.add(curr.id);
            acc.push(curr);
          }
          return acc;
        }, prev)
      );
    } catch (error: any) {
      setIsFetching(false);
      setError(error);
    }
  }

  useEffect(() => {
    loadMore();
  }, []);

  const value = { data, error, isFetching, hasMore, loadMore };

  return (
    <randomImagesContext.Provider value={value}>
      {children}
    </randomImagesContext.Provider>
  );
}
