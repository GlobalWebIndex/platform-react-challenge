import { useCallback, useEffect, useRef, useState } from "react";
import { ParamsType } from "../services/Service";
import { postItem } from "../services/postItem";

interface IUsePostItem<T, R> {
  isPending: boolean;
  saveItem: (body: T) => Promise<R>;
}
export function usePostItem<T, R>(
  path: string,
  params?: Partial<ParamsType>
): IUsePostItem<T, R> {
  const [isPending, setIsPending] = useState(false);

  const abortControllerRef = useRef(new AbortController());

  const saveItem = useCallback(
    async (body: T): Promise<R> => {
      setIsPending(true);
      try {
        const response = await postItem<T, R>({
          params,
          signal: abortControllerRef.current.signal,
          path,
          body
        });
        setIsPending(false);
        return response;
      } catch (error) {
        setIsPending(false);
        console.error("Error saving item: ", (error as Error).message);
        throw error;
      }
    },
    [params, path]
  );

  useEffect(() => {
    const controller = abortControllerRef.current;

    return (): void => {
      controller.abort();
    };
  }, []);

  return {
    isPending,
    saveItem
  };
}
