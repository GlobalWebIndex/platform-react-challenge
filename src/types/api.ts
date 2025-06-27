export interface CatImage {
  id: string;
  url: string;
  width: number;
  height: number;
  breeds?: Breed[];
}

export interface BreedWeight {
  imperial: string;
  metric: string;
}

export interface Breed {
  id: number;
  name: string;
  weight: BreedWeight;
  cfa_url: string;
  vetstreet_url: string;
  vcahospitals_url: string;
  temperament: string;
  origin: string;
  description: string;
  life_span: string;
  indoor: number;
  reference_image_id: string;
  image?: Omit<CatImage, 'breeds'>;
}

export interface Favorite {
  id: number;
  user_id: string;
  image_id: string;
  sub_id: string;
  created_at: string;
  image: Pick<CatImage, 'id' | 'url'>;
}
