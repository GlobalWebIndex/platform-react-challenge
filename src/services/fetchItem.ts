import { ParamsType, Service } from "./Service";

interface FetchItemProps {
  signal: AbortSignal;
  dynamicParams: Partial<ParamsType>;
  path: string;
}

export async function fetchItem<T>({
  signal,
  dynamicParams: params,
  path
}: FetchItemProps): Promise<T> {
  const service = new Service<T>(path);

  try {
    const response = await service.fetchEntityById({ params, signal });
    return response;
  } catch (error) {
    if ((error as Error).name === "AbortError") {
      console.warn("Request was aborted");
    } else {
      console.error("Error fetching cat images: ", (error as Error).message);
    }
    return {} as T;
  }
}
