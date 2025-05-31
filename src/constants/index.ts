import type { TRoutesConfig } from '../@types'

export const routesConfig = {
  home: '/',
  breeds: '/breeds',
  favourites: '/favourites',
  catDetails: '/cat/:catId',
  breedDetails: '/breed/:breedId',
} as TRoutesConfig

export const catsToFetchLimit = 10

export const endpoints = {
  API: 'https://api.thecatapi.com',
  ImageSearch: 'v1/images/search',
  Breeds: 'v1/breeds',
  CatImage: 'v1/images',
  Favourites: 'v1/favourites',
}

export const genericErrorMessage = 'Something went wrong, please refresh the page!'
export const abortErrorName = 'AbortError'
export const apiErrorMessage = 'Could not fetch the data for that resource'
