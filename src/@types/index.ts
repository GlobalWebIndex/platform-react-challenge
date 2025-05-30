export type TRoute = '/' | '/breeds' | '/favourites' | '/cat/:catId' | '/breed/:breedId'

export type TRoutesConfig = {
  [key in string]: TRoute
}

export type TCatId = string
export type TCatUrl = string

export type TBreed = {
  id: string
  name: string
}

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
