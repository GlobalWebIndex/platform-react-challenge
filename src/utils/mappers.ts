import { TheCatAPI } from "@thatapicompany/thecatapi";

/** Unfortunately the NPM package doesn't export the return types Image/BaseImage, so we extract it with some Typescript magic */
type CatApiImage = Awaited<ReturnType<TheCatAPI["images"]["searchImages"]>>[0];

export interface Cat {
    id: string;
    src: string;
    alt: string;
    width: number;
    height: number;
    breeds?: Breed[]
    isFavorite: boolean;
}
export const mapCatApiResponseToInternalRepresentation = (apiItem: CatApiImage): Cat => {
  return {
    id: apiItem.id,
    src: apiItem.url,
    alt: `Cat`,
    width: apiItem.width,
    height: apiItem.height,
    breeds: apiItem.breeds?.map(mapBreedApiResponseToInternalRepresentation), 
    isFavorite: false
    }
};

export interface Breed {
id: string;
name: string;
description: string;
country: {
    name: string;
    code: string;
}
metrics: {
    energy: number;
    adaptability: number;
    childFriendly: number;
    dogFriendly: number;
}
links: Record<string, string>
}

export const mapBreedApiResponseToInternalRepresentation = (breedItem: CatApiImage["breeds"][number]): Breed => {
    return {
        id: breedItem.id,
        name: breedItem.name,
        description: breedItem.description,
        country: {
            name: breedItem.origin,
            code: breedItem["country_code"],
        },
        metrics: {
            energy: breedItem.energy_level,
            adaptability: breedItem.adaptability,
            childFriendly: breedItem["child_friendly"],
            dogFriendly: breedItem["dog_friendly"]
        },
        links: {
            wikipedia: breedItem["wikipedia_url"],
            vetstreet: breedItem["vetstreet_url"]
        }
    }
}
