export const getBreedsUrl = () => "/breeds";
export const getBreedUrl = (breed_id: string) => `/breeds/?id=${breed_id}`;
export const getCatImageUrl = (image_id: string) => `/?id=${image_id}`;
export const getFavouritesUrl = () => "/favourites";

export const isDataWithResponseInit = (
  value: any
): value is {
  type: "DataWithResponseInit";
  data: string;
  init: ResponseInit | null;
} =>
  typeof value === "object" &&
  value != null &&
  value.data !== undefined &&
  typeof value.init === "object" &&
  value.type === "DataWithResponseInit";

export const isSafePositiveInteger = (value?: number): value is number =>
  undefined !== value && 0 < value && Number.isSafeInteger(value);
