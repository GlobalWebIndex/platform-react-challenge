import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../../../lib/api-client';
import { Favorite } from '../../../types/api';

export const getFavorites = async (): Promise<Favorite[]> => {
  return apiFetch('favourites');
};

export const addFavorite = async (imageId: string): Promise<Favorite> => {
  return apiFetch('favourites', {
    method: 'POST',
    body: JSON.stringify({ image_id: imageId }),
  });
};

export const deleteFavorite = async (favoriteId: string): Promise<void> => {
  return apiFetch(`favourites/${favoriteId}`, {
    method: 'DELETE',
  });
};

export const useFavorites = () => {
  return useQuery({
    queryKey: ['favorites'],
    queryFn: getFavorites,
  });
};

export const useAddFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addFavorite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });
};

export const useDeleteFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteFavorite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });
};
