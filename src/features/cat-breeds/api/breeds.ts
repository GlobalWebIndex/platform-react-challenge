import { useQuery } from '@tanstack/react-query';
import { Breed, CatImage } from '../../../types/api';
import { apiFetch } from '../../../lib/api-client';

export const getBreeds = async (): Promise<Breed[]> => {
  return apiFetch('breeds');
};

export const getBreedImages = async (breedId: string): Promise<CatImage[]> => {
  return apiFetch(`images/search?breed_ids=${breedId}&limit=10`);
};

export const useBreeds = () => {
  return useQuery({
    queryKey: ['breeds'],
    queryFn: getBreeds,
  });
};

export const useBreedImages = (breedId: string) => {
  return useQuery({
    queryKey: ['breed-images', breedId],
    queryFn: () => getBreedImages(breedId),
    enabled: !!breedId,
  });
};
