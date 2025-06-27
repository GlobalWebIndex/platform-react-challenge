import { apiFetch } from '../../../lib/api-client';
import { CatImage } from '../../../types/api';

import { useInfiniteQuery } from '@tanstack/react-query';

export const getRandomCats = async (
  limit = 10,
  pageParam = 0,
): Promise<CatImage[]> => {
  return apiFetch(`images/search?limit=${limit}&page=${pageParam}`);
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
