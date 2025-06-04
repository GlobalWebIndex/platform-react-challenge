export interface CatImage {
  id: string;
  url: string;
  width: number;
  height: number;
  breeds?: CatBreed[];
}

export interface CatBreed {
  id: string;
  name: string;
  image?: {
    id: string;
    url: string;
    width: number;
    height: number;
  };
}

export interface FavouriteCat {
  id: number;
  image_id: string;
  created_at: string;
  image: {
    id: string;
    url: string;
  };
}

export interface PaginationData {
  count: number;
  page: { current: number; last: number; limit: number };
}
