import { useEffect, useState } from "react";
import { ParamsType } from "../services/Service";
import { fetchItems } from "../services/fetchItems";

const defaultParams: Partial<ParamsType> = {
  page: 0,
  order: "ASC"
};

interface IUseGetItems<T> {
  items: T[];
  isLoading: boolean;
  setDynamicParams: (
    params:
      | Partial<ParamsType>
      | ((prevParams: Partial<ParamsType>) => Partial<ParamsType>)
  ) => void;
  setPath: (path: string) => void;
}

export function useGetItems<T>(
  initialPath?: string,
  params?: Partial<ParamsType>
): IUseGetItems<T> {
  const [items, setItems] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [path, setPath] = useState(initialPath);
  const [dynamicParams, setDynamicParams] = useState<Partial<ParamsType>>({
    ...defaultParams,
    ...params
  });

  useEffect(() => {
    if (!path) return;

    const abortController = new AbortController();

    fetchItems<T>({ dynamicParams, signal: abortController.signal, path })
      .then((response) => {
        setItems((prevItems) => [...prevItems, ...response]);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching items: ", (error as Error).message);
        setIsLoading(false);
      });

    return (): void => {
      abortController.abort();
    };
  }, [path, dynamicParams]);

  return {
    items,
    isLoading,
    setDynamicParams,
    setPath
  };
}
