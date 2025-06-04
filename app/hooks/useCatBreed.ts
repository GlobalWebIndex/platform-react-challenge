import { useQueryClient } from "@tanstack/react-query";
import { getBreed } from "~/api";
import { useEffect, useState } from "react";
import type { CatBreed } from "~/types";

export function useCatBreed(breed_id: string) {
  const queryClient = useQueryClient();

  const [data, setData] = useState<Omit<CatBreed, "image">>();
  const [error, setError] = useState<{ status: number; statusText: string }>();

  async function load() {
    try {
      const result = await queryClient.fetchQuery({
        queryKey: ["breed", breed_id],
        queryFn: () => getBreed(breed_id),
      });
      setData(result);
    } catch (error: any) {
      setError(() => error);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return { data, error };
}
