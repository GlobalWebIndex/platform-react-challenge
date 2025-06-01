export type TRoute =
  | '/'
  | '/breeds'
  | '/favourites'
  | '/cat/:catId'
  | '/breed/:breedId'

export type TRoutesConfig = {
  [key in string]: TRoute
}

export type TCatId = string
export type TCatUrl = string
export type TFavouriteId = number
export type TBreedId = string

export type TBreed = {
  id: TBreedId
  name: string
  description: string
  image: {
    url: string
  }
}

export type TBreeds = TBreed[]

export type TCategory = {
  id: number
  name: string
}

export type TCatImage = {
  breeds: TBreed[]
  categories?: TCategory[]
  height: number
  id: TCatId
  url: TCatUrl
  width: number
}

export type TCatImages = TCatImage[]

export type TFavourite = {
  image: {
    id: TCatId
    url: TCatUrl
  }
  image_id: TCatId
  id: TFavouriteId
}

export type TFavourites = TFavourite[]
