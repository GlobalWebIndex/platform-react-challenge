import { TheCatAPI } from "@thatapicompany/thecatapi";
import { mapCatApiResponseToInternalRepresentation } from "./mappers";

const api = new TheCatAPI(`${process.env.NEXT_PUBLIC_CAT_API_KEY || ""}`);

export const fetchCatImages = async ({ limit = 10, hasBreeds = false }) => {
  try {
    const response = await api.images.searchImages({ limit, hasBreeds });
    const mappedData = response.map(mapCatApiResponseToInternalRepresentation);
    return { data: mappedData, error: false };
  } catch (error) {
    console.error("Error fetching cat images:", error);
    return { data: [], error };
  }
};
