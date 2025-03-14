import { useCallback, useEffect, useRef, useState } from "react";
import { ParamsType } from "../services/Service";
import { fetchItems } from "../services/fetchItems";

const defaultParams: Partial<ParamsType> = {
  page: 0
};
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
interface IUseGetItems<T> {
  items: T[];
  isLoading: boolean;
  isError: boolean;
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
  const [isError, setIsError] = useState(false);
  const [path, setPath] = useState(initialPath);
  const [dynamicParams, setDynamicParams] = useState<Partial<ParamsType>>({
    ...defaultParams,
    ...params
  });

  // It keeps track of the previous items length, used useRef to avoid re-rendering
  const itemsLengthRef = useRef(items.length);

  const onFetchItems = useCallback(
    async (internalPath: string, abortController: AbortController) => {
      setIsLoading(true);
      try {
        const response = await fetchItems<T>({
          dynamicParams,
          signal: abortController.signal,
          path: internalPath
        });
        setItems((prevItems) => [...prevItems, ...response]);
      } catch (error) {
        console.error("Error fetching items: ", (error as Error).message);
        setIsError(true);
      } finally {
        // If there are no items, wait for 1.5 second before setting isLoading to
        // false to avoid flickering empty state
        // This should investigated and be fixed for production
        if (itemsLengthRef.current === 0) await delay(1500);
        setIsLoading(false);
      }
    },
    [dynamicParams]
  );

  useEffect(() => {
    if (!path) return;
    const abortController = new AbortController();
    onFetchItems(path, abortController);

    return (): void => {
      abortController.abort();
    };
  }, [path, dynamicParams, onFetchItems]);

  useEffect(() => {
    itemsLengthRef.current = items.length;
  }, [items]);

  return {
    items,
    isLoading,
    isError,
    setDynamicParams,
    setPath
  };
}
