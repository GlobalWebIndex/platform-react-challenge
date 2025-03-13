import { ParamsType, Service } from "./Service";

interface PostItemProps<T> {
  signal: AbortSignal;
  params?: Partial<ParamsType>;
  path: string;
  body?: T;
}

export async function postItem<T, R>({
  signal,
  params,
  path,
  body
}: PostItemProps<T>): Promise<R> {
  const service = new Service<T, R>(path);
  try {
    return await service.postEntity({ params, signal, body });
  } catch (error) {
    console.error("Error posting cat image:", (error as Error).message);
    return {} as R;
  }
}
