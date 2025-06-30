import { apiFetch } from '../../../lib/api-client';
import { CatImage } from '../../../types/api';

import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

export const getRandomCats = async (
  limit = 10,
  pageParam = 0,
): Promise<CatImage[]> => {
  return apiFetch(
    `images/search?page=${pageParam}&limit=${limit}&mime_types=jpg`,
  );
};

export const useRandomCats = (limit = 10) => {
  return useInfiniteQuery({
    queryKey: ['random-cats', limit],
    queryFn: ({ pageParam }) => getRandomCats(limit, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === limit ? allPages.length + 1 : undefined;
    },
  });
};

export const getCatById = (id: string): Promise<CatImage> =>
  apiFetch(`images/${id}`);

export const useCatById = (id?: string) => {
  return useQuery({
    queryKey: ['cat', id],
    queryFn: () => getCatById(id!),
    enabled: !!id,
  });
};
