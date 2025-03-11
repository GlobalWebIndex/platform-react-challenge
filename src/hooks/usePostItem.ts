import { useState } from "react";
import { ParamsType } from "../services/Service";
import { postItem } from "../services/postItem";

interface IUsePostItem<T> {
  response: T | null;
  isPending: boolean;
  saveItem: (body: T) => Promise<void>;
}
export function usePostItem<T>(
  path: string,
  params?: Partial<ParamsType>
): IUsePostItem<T> {
  const [isPending, setIsPending] = useState(false);
  const [response, setResponse] = useState<T | null>(null);

  const abortController = new AbortController();
  async function saveItem(body: T): Promise<void> {
    setIsPending(true);
    postItem<T>({ params, signal: abortController.signal, path, body })
      .then((response) => {
        setIsPending(false);
        setResponse(response);
      })
      .catch(() => setIsPending(false));
  }
  return {
    response,
    isPending,
    saveItem
  };
}
