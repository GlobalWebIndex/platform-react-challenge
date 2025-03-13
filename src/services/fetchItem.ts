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
    return await service.fetchEntityById({ params, signal });
  } catch (error) {
    console.error("Error fetching cat images:", (error as Error).message);
    return {} as T;
  }
}
