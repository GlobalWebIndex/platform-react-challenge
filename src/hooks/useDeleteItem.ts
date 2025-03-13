import { useCallback, useEffect, useRef, useState } from "react";
import { deleteItem } from "../services/deleteItem";

interface IUseDeleteItem {
  handleDeleteItem: () => Promise<void>;
  isPending: boolean;
}

export function useDeleteItem(path: string): IUseDeleteItem {
  const [isPending, setIsPending] = useState(false);

  const abortControllerRed = useRef(new AbortController());

  const handleDeleteItem = useCallback(async (): Promise<void> => {
    setIsPending(true);
    try {
      await deleteItem({ signal: abortControllerRed.current.signal, path });
    } catch (error) {
      console.error("Error deleting item: ", (error as Error).message);
    } finally {
      setIsPending(false);
    }
  }, [path]);

  useEffect(() => {
    const controller = abortControllerRed.current;

    return (): void => {
      controller.abort();
    };
  }, []);

  return {
    handleDeleteItem,
    isPending
  };
}
