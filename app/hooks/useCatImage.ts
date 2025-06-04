import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { getImage } from "~/api";
import type { CatImage } from "~/types";

export function useCatImage(image_id: string) {
  const queryClient = useQueryClient();

  const [data, setData] = useState<CatImage>();
  const [error, setError] = useState<{ status: number; statusText: string }>();

  async function load() {
    try {
      const result = await queryClient.fetchQuery({
        queryKey: ["image", image_id],
        queryFn: () => getImage(image_id),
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
