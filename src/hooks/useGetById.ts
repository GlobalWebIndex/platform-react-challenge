import { useEffect, useState } from "react";
import { ParamsType } from "../services/Service";
import { fetchItem } from "../services/fetchItem";

const defaultParams: Partial<ParamsType> = {
  page: 0
};

interface IUseGetItems<T> {
  item: T;
  isLoading: boolean;
  setDynamicParams: (
    params:
      | Partial<ParamsType>
      | ((prevParams: Partial<ParamsType>) => Partial<ParamsType>)
  ) => void;
}

export function useGetById<T>(
  path: string,
  params?: Partial<ParamsType>
): IUseGetItems<T> {
  const [item, setItem] = useState<T>({} as T);
  const [isLoading, setIsLoading] = useState(false);
  const [dynamicParams, setDynamicParams] = useState<Partial<ParamsType>>({
    ...defaultParams,
    ...params
  });

  useEffect(() => {
    const abortController = new AbortController();

    setIsLoading(true);
    fetchItem<T>({ dynamicParams, signal: abortController.signal, path })
      .then((response) => {
        setItem(response);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching item: ", (error as Error).message);
        setIsLoading(false);
      });

    return (): void => {
      abortController.abort();
    };
  }, [path, dynamicParams]);

  return {
    item,
    isLoading,
    setDynamicParams
  };
}
