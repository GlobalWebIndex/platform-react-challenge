import { useState } from "react";
import { ParamsType } from "../services/Service";
import { postItem } from "../services/postItem";

interface IUsePostItem<T> {
  response: T | null;
  isPending: boolean;
  saveItem: (body: T) => void;
}
export function usePostItem<T>(
  path: string,
  params?: Partial<ParamsType>,
  body?: T
): IUsePostItem<T> {
  const [isPending, setIsPending] = useState(false);
  const [response, setResponse] = useState<T | null>(null);

  const abortController = new AbortController();
  function saveItem(): void {
    setIsPending(true);
    postItem<T>({ params, signal: abortController.signal, path, body }).then(
      (response) => {
        setIsPending(false);
        setResponse(response);
      }
    );
  }
  return {
    response,
    isPending,
    saveItem
  };
}
