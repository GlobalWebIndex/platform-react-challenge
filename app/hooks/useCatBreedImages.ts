import { useQueryClient } from "@tanstack/react-query";
import { getBreedImages } from "~/api";
import { useEffect, useState } from "react";
import type { CatImage } from "~/types";

export function useCatBreedImages(breed_id: string) {
  const queryClient = useQueryClient();

  const [data, setData] = useState<CatImage[]>();
  const [error, setError] = useState();

  const [isFetched, setIsFetched] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  async function load() {
    setIsFetching(true);

    try {
      const result = await queryClient.fetchQuery({
        queryKey: ["breed-images", breed_id],
        queryFn: () => getBreedImages(breed_id, 100),
      });

      setData(result);
      setIsFetched(() => true);
      setIsFetching(() => false);
    } catch (error: any) {
      setIsFetched(() => true);
      setIsFetching(() => false);
      setError(() => error);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return { data, error, isFetched, isFetching };
}
