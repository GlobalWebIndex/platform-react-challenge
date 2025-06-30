import { Card } from '../../../components/ui/card';
import { Breed } from '../../../types/api';

type BreedsListProps = {
  breeds: Breed[];
  onBreedClick: (id: string) => void;
};

export const BreedsList = ({ breeds, onBreedClick }: BreedsListProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {breeds.map((breed) => (
        <Card
          data-testid="breed-card"
          key={breed.id}
          className="cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={() => onBreedClick(String(breed.id))}
        >
          <h3 className="font-bold text-lg">{breed.name}</h3>
          <p className="text-gray-600 line-clamp-2">{breed.description}</p>
        </Card>
      ))}
    </div>
  );
};
