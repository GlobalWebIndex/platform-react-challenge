import { ParamsType, Service } from "./Service";

export async function fetchItems<T>({
  signal,
  params
}: {
  signal: AbortSignal;
  params: Partial<ParamsType>;
}): Promise<T[]> {
  const service = new Service<T>("images/search");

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
