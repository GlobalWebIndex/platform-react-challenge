import { ParamsType, Service } from "./Service";

interface FetchItemsProps {
  signal: AbortSignal;
  dynamicParams: Partial<ParamsType>;
  path: string;
}

export async function fetchItems<T>({
  signal,
  dynamicParams: params,
  path
}: FetchItemsProps): Promise<T[]> {
  const service = new Service<T>(path);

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
