import { useNavigate } from 'react-router-dom';
import { Image } from '../../../components/ui/image';
import { Modal } from '../../../components/ui/modal';
import { Spinner } from '../../../components/ui/spinner';
import { Breed, CatImage } from '../../../types/api';
import { useBreedImages } from '../api/breeds';
import { BreedInfo } from './breed-info';

type BreedModalProps = {
  breed: Breed;
  breedId?: string;
  isOpen: boolean;
  onClose: () => void;
  onImageClick?: (image: CatImage) => void;
};

export const BreedModal = ({ breed, isOpen, onClose }: BreedModalProps) => {
  const navigate = useNavigate();
  const { data: images = [], isLoading } = useBreedImages(String(breed.id));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${breed.name} Cats`}
      size="lg"
    >
      <div className="space-y-6">
        <BreedInfo breed={breed} />

        <div>
          <h3 className="text-lg font-semibold mb-4">Images</h3>
          {isLoading ? (
            <div className="text-center py-8">
              <Spinner size="lg" />
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {images?.map((cat) => (
                <Image
                  key={cat.id}
                  alt="Cat image"
                  src={cat.url}
                  onClick={() => navigate(`/images/${cat.id}`)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
