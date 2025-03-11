import { ParamsType, Service } from "./Service";

interface PostItemProps<T> {
  signal: AbortSignal;
  params?: Partial<ParamsType>;
  path: string;
  body?: T;
}

export async function postItem<T>({
  signal,
  params,
  path,
  body
}: PostItemProps<T>): Promise<T> {
  const service = new Service<T>(path);

  try {
    const response = await service.postEntity({ params, signal, body });
    return response;
  } catch (error) {
    if ((error as Error).name === "AbortError") {
      console.warn("Request was aborted");
    } else {
      console.error("Error posting cat image: ", (error as Error).message);
    }
    return {} as T;
  }
}
