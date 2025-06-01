import type { TRoutesConfig } from '../@types'

export const routesConfig = {
  home: '/',
  breeds: '/breeds',
  favourites: '/favourites',
  catDetails: '/cat/:catId',
  breedDetails: '/breed/:breedId',
} as TRoutesConfig

export const catsToFetchLimit = 10
export const breedsToFetchLimit = 8

export const endpoints = {
  API: 'https://api.thecatapi.com',
  ImageSearch: 'v1/images/search',
  Breeds: 'v1/breeds',
  CatImage: 'v1/images',
  Favourites: 'v1/favourites',
}

export const abortErrorName = 'AbortError'

export const errorMessages = {
  generic: 'Something went wrong, please refresh the page!',
  abort: 'Request was aborted',
  apiFetch: 'Could not fetch the data for that resource',
  apiUpdate: 'Failed to update favourite',
}
