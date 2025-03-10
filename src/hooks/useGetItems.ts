import { useEffect, useState } from "react";
import { ParamsType } from "../services/Service";
import { fetchItems } from "../services/fetchItems";

const defaultParams: Partial<ParamsType> = {
  page: 0
};

interface IUseGetItems<T> {
  items: T[];
  isLoading: boolean;
  setParams: (
    params:
      | Partial<ParamsType>
      | ((prevParams: Partial<ParamsType>) => Partial<ParamsType>)
  ) => void;
}

export function useGetItems<T>(path: string): IUseGetItems<T> {
  const [items, setItems] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [params, setParams] = useState<Partial<ParamsType>>(defaultParams);

  useEffect(() => {
    const abortController = new AbortController();

    setIsLoading(true);
    fetchItems<T>({ params, signal: abortController.signal, path })
      .then((response) => {
        setItems((prevItems) => [...prevItems, ...response]);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));

    return (): void => {
      abortController.abort();
    };
  }, [params]);

  return {
    items,
    isLoading,
    setParams
  };
}
