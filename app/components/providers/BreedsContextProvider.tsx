import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { getBreeds } from "~/api";
import { breedsContext } from "~/contexts";
import type { CatBreed } from "~/types";

interface BreedsContextProviderProps {
  children: React.ReactNode;
}

export function BreedsContextProvider({
  children,
}: BreedsContextProviderProps) {
  const queryClient = useQueryClient();

  const [data, setData] = useState<CatBreed[]>([]);
  const [error, setError] = useState();
  const [hasMore, setHasMore] = useState(false);
  const [isFetching, setIsFetching] = useState(false);

  const page = useMemo(() => ({ current: -1, last: 1, limit: 10 }), []);

  async function loadMore() {
    const nextPage = page.current + 1;

    if (isFetching || nextPage > page.last) {
      return;
    }

    setIsFetching(true);

    try {
      const result = await queryClient.fetchQuery({
        queryKey: ["breeds", page.limit, nextPage],
        queryFn: () => getBreeds(page.limit, nextPage),
      });

      page.current = result.page.current;
      page.last = result.page.last;
      page.limit = result.page.limit;

      setHasMore(() => page.current < page.last);
      setIsFetching(() => false);
      setData((prev) => [...prev, ...result.data]);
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
    <breedsContext.Provider value={value}>{children}</breedsContext.Provider>
  );
}
