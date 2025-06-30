import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDeleteFavorite, useFavorites } from '../api/favorites';
import { Spinner } from '../../../components/ui/spinner';
import { Favorite } from '../../../types/api';
import { Image } from '../../../components/ui/image';
import { Button } from '../../../components/ui/button';

export const FavoritesGrid: React.FC = () => {
  const navigate = useNavigate();
  const { data: favorites, isLoading, isError } = useFavorites();
  const { mutate: removeFavorite } = useDeleteFavorite();

  if (isLoading) {
    return (
      <div className="text-center py-10">
        <Spinner size="lg" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-10 text-red-500">
        Failed to load favorites
      </div>
    );
  }

  if (favorites?.length === 0) {
    return (
      <div className="text-center py-10">You have no favorite cats yet.</div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {favorites &&
          favorites.map((fav: Favorite) => (
            <div key={fav.id} className="relative">
              <Image
                src={fav.image.url}
                alt={`Favorite cat ${fav.image_id}`}
                onClick={() => navigate(`/images/${fav.image_id}`)}
                className="cursor-pointer rounded-lg"
              />
              <Button
                className="absolute top-2 right-2"
                variant="secondary"
                onClick={() => removeFavorite(String(fav.id))}
              >
                Remove
              </Button>
            </div>
          ))}
      </div>
    </div>
  );
};
