import { CatImage } from "../models/CatImage";
import { ParamsType, Service } from "./Service";

const service = new Service<CatImage>("images/search");

export async function fetchCatImages({
  signal,
  params
}: {
  signal: AbortSignal;
  params: Partial<ParamsType>;
}): Promise<CatImage[]> {
  try {
    const response = await service.fetchEntities({ params, signal });
    return response;
  } catch (error) {
    if ((error as Error).name === "AbortError") {
      console.warn("Request was aborted");
    } else {
      console.error("Error fetching cat images: ", (error as Error).message);
    }
    return [];
  }
}
