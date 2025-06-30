import { Copy } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Image } from '../../../components/ui/image';
import { Modal } from '../../../components/ui/modal';
import { CatImage } from '../../../types/api';
import { BreedInfo } from '../../cat-breeds/components/breed-info';

type ImageModalProps = {
  image: CatImage;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export const ImageModal = ({
  image,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite,
}: ImageModalProps) => {
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy link to clipboard:', err);
      alert('Failed to copy link. Your browser may not support this feature.');
    }
  };

  if (!image) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Cat Details" size="md">
      <div className="space-y-4">
        <div className="rounded-lg overflow-hidden">
          <Image
            src={image.url}
            alt={`Detailed view of cat ${image.id}`}
            className="w-full h-80"
          />
        </div>

        {image.breeds?.[0] && <BreedInfo breed={image.breeds[0]} />}

        <div className="flex gap-2">
          <Button
            variant={isFavorite ? 'secondary' : 'primary'}
            onClick={onToggleFavorite}
          >
            {isFavorite ? 'Remove Favorite' : 'Add to Favorites'}
          </Button>

          <Button variant="secondary" onClick={copyLink} icon={<Copy />}>
            Copy link
          </Button>
        </div>
      </div>
    </Modal>
  );
};
