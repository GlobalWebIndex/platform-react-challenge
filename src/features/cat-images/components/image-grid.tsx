import React from 'react';
import { useRandomCats } from '../api/cats';
import { Button } from '../../../components/ui/button';
import { Image } from '../../../components/ui/image';
import { Spinner } from '../../../components/ui/spinner';

type ImageGridProps = { onImageClick?: (id: string) => void };

const ImageGrid: React.FC<ImageGridProps> = ({ onImageClick }) => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useRandomCats(10);

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <Spinner className="mx-auto" size="lg" />
      </div>
    );
  }

  if (error) return <div>Error loading cats</div>;

  const images = data?.pages.flatMap((page) => page);

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {images?.map((cat) => (
          <Image
            key={cat.id}
            alt="Cat image"
            src={cat.url}
            onClick={onImageClick ? () => onImageClick(cat.id) : undefined}
          />
        ))}
      </div>

      {hasNextPage && (
        <div className="mt-6 text-center">
          <Button onClick={() => fetchNextPage()} loading={isFetchingNextPage}>
            Load More
          </Button>
        </div>
      )}
    </div>
  );
};

export default ImageGrid;
