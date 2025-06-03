import { TBreeds, TCatImages, TFavourites } from '../@types'

export const mockedImageWithBreed = {
  id: 'img2',
  url: 'img2.jpg',
  breeds: [
    {
      id: 'beng',
      name: 'Bengal',
      description: 'A playful and energetic breed with a wild appearance.',
      image: {
        url: 'bengal.jpg',
      },
    },
  ],
  width: 640,
  height: 480,
}

export const mockedImages = [
  {
    id: 'img1',
    url: 'img1.jpg',
    breeds: [],
    width: 800,
    height: 600,
  },
  mockedImageWithBreed,
] as TCatImages

export const catId = 'img2'
export const breedId = 'beng'

export const mockedBreeds = [
  {
    id: 'beng',
    name: 'Bengal',
    description: 'A playful and energetic breed with a wild appearance.',
    image: {
      url: 'bengal.jpg',
    },
  },
  {
    id: 'siam',
    name: 'Siamese',
    description:
      'A vocal and affectionate breed known for its striking blue eyes.',
    image: {
      url: 'siamese.jpg',
    },
  },
] as TBreeds

export const mockedFavourites = [
  {
    image: {
      id: 'img1',
      url: 'img1.jpg',
    },
    image_id: 'img1',
    id: 1,
  },
  {
    image: {
      id: 'img2',
      url: 'img2.jpg',
    },
    image_id: 'img2',
    id: 2,
  },
] as TFavourites
