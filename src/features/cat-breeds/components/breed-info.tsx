import { InfoItem } from '../../../components/ui/info-item';
import { Breed } from '../../../types/api';

type BreedInfoProps = {
  breed: Breed;
};

export const BreedInfo = ({ breed }: BreedInfoProps) => {
  const traits = [
    { label: 'Temperament', value: breed.temperament },
    { label: 'Origin', value: breed.origin },
    { label: 'Life Span', value: breed.life_span },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">{breed.name}</h2>
      <p className="text-gray-700">{breed.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {traits.map(
          (trait, index) =>
            trait.value && (
              <InfoItem key={index} label={trait.label} value={trait.value} />
            ),
        )}
      </div>
    </div>
  );
};
