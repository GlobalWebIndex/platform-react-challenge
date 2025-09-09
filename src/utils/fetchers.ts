"use server";
import { TheCatAPI, Breed as CatApiBreed } from "@thatapicompany/thecatapi";
import {
  Cat,
  Breed,
  mapBreedApiResponseToInternalRepresentation,
  mapCatApiResponseToInternalRepresentation,
  mapFavoritesApiResponseToInternalRepresentation,
} from "./mappers";
import { getUserId } from "./user";

const api = new TheCatAPI(`${process.env.NEXT_PUBLIC_CAT_API_KEY || ""}`);

type FetchCatParams = {
  limit?: number;
  hasBreeds?: boolean;
  breed?: CatApiBreed;
};

type Response<T> = Promise<
  | {
      data: T;
      error: boolean;
    }
  | { data: null; error: boolean }
>;
export const fetchCatImages = async ({
  limit = 10,
  hasBreeds = false,
  breed,
}: FetchCatParams): Response<Cat[]> => {
  try {
    const response = await api.images.searchImages({
      limit,
      hasBreeds,
      breeds: breed ? [breed] : [],
    });
    const mappedData = response.map(mapCatApiResponseToInternalRepresentation);
    return { data: mappedData, error: false };
  } catch (error) {
    console.error("Error fetching cat images:", error);
    return { data: [], error: true };
  }
};

export const getCatImage = async (id: string): Response<Cat> => {
  try {
    const response = await api.images.getImage(id);
    const mappedData = mapCatApiResponseToInternalRepresentation(response);
    return { data: mappedData, error: false };
  } catch (error) {
    console.error("Error fetching cat images:", error);
    return { data: null, error: true };
  }
};

export const fetchBreedsList = async () => {
  try {
    const response = await fetch("https://api.thecatapi.com/v1/breeds");
    const responseJson = await response.json();
    const mappedData = responseJson.map(
      mapBreedApiResponseToInternalRepresentation,
    );
    return { data: mappedData, error: false };
  } catch (error) {
    console.error("Error fetching cat images:", error);
    return { data: [], error };
  }
};

export const getBreedInfo = async (id: string): Response<Breed> => {
  try {
    const response = await fetch(
      `https://api.thecatapi.com/v1/breeds/${id}`,
    ).then((res) => res.json());
    const mappedData = mapBreedApiResponseToInternalRepresentation(response);
    return { data: mappedData, error: false };
  } catch (error) {
    console.error("Error fetching breed info:", error);
    return { data: null, error: true };
  }
};
export const addToFavorites = async (imageId: string) => {
  const userId = await getUserId();
  try {
    const response = await api.favourites.addFavourite(imageId, userId);
    return { data: response, error: false };
  } catch (error) {
    console.error("Error adding to favorites:", error);
    return { data: null, error };
  }
};

export const removeFromFavorites = async (favoriteId: number) => {
  try {
    const response = await api.favourites.deleteFavourite(favoriteId);
    return { data: response, error: false };
  } catch (error) {
    console.error("Error removing from favorites:", error);
    return { data: null, error };
  }
};

export const getFavorites = async () => {
  const userId = await getUserId();
  try {
    const response = await api.favourites.getFavourites(userId);
    const favoritesWithImageData = await Promise.all(
      response.map(async (favItem) => {
        const imageData = await api.images.getImage(favItem.imageId);
        return {
          ...favItem,
          imageData,
        };
      }),
    );

    const mappedData = favoritesWithImageData.map(
      mapFavoritesApiResponseToInternalRepresentation,
    );
    return { data: mappedData, error: false };
  } catch (error) {
    console.error("Error fetching favorites:", error);
    return { data: null, error };
  }
};
