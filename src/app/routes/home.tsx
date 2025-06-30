import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ImageGrid from '../../features/cat-images/components/image-grid';
import { ImageModal } from '../../features/cat-images/components/image-modal';
import { useCatById } from '../../features/cat-images/api/cats';
import {
  useAddFavorite,
  useDeleteFavorite,
  useFavorites,
} from '../../features/cat-favorites/api/favorites';
import { Favorite } from '../../types/api';

const HomeRoute: React.FC = () => {
  const navigate = useNavigate();
  const { imageId } = useParams<{ imageId?: string }>();
  const { data: cat } = useCatById(imageId);

  const { data: favorites } = useFavorites();
  const addFavorite = useAddFavorite();
  const deleteFavorite = useDeleteFavorite();

  const isFav =
    favorites?.some((f: Favorite) => f.image_id === imageId) ?? false;

  const favoriteId = favorites
    ?.find((f: Favorite) => f.image_id === imageId)
    ?.id.toString();

  return (
    <>
      <ImageGrid onImageClick={(id: string) => navigate(`/images/${id}`)} />

      {imageId && cat && (
        <ImageModal
          isOpen
          onClose={() => navigate(-1)}
          image={cat}
          isFavorite={isFav}
          onToggleFavorite={() => {
            if (isFav && favoriteId) {
              deleteFavorite.mutate(favoriteId);
            } else {
              addFavorite.mutate(cat.id);
            }
          }}
        />
      )}
    </>
  );
};

export default HomeRoute;
