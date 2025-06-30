import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { BreedsList } from '../../features/cat-breeds/components/breeds-list';
import { BreedModal } from '../../features/cat-breeds/components/breed-modal';
import { useBreeds } from '../../features/cat-breeds/api/breeds';
import { Spinner } from '../../components/ui/spinner';

const BreedsRoute: React.FC = () => {
  const navigate = useNavigate();
  const { breedId } = useParams<{ breedId?: string }>();

  const { data: breeds, isLoading, error } = useBreeds();

  const selectedBreed = breedId
    ? breeds?.find((breed) => String(breed.id) === breedId)
    : null;

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <Spinner className="mx-auto" size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-500">Failed to load breeds</div>
    );
  }

  if (!breeds || breeds.length === 0) {
    return <div className="text-center py-8">No breeds found</div>;
  }

  return (
    <>
      <BreedsList
        breeds={breeds}
        onBreedClick={(id) => navigate(`/breeds/${id}`)}
      />

      {breedId && selectedBreed && (
        <BreedModal
          breed={selectedBreed}
          breedId={breedId}
          isOpen
          onClose={() => navigate(-1)}
        />
      )}
    </>
  );
};

export default BreedsRoute;
