import { useState } from "react";
import { deleteItem } from "../services/deleteItem";

interface IUseDeleteItem {
  handleDeleteItem: () => Promise<void>;
  isPending: boolean;
}

export function useDeleteItem(path: string): IUseDeleteItem {
  const [isPending, setIsPending] = useState(false);

  const abortController = new AbortController();

  async function handleDeleteItem(): Promise<void> {
    setIsPending(true);
    try {
      await deleteItem({ signal: abortController.signal, path });
    } catch (error) {
      console.error("Error deleting item: ", (error as Error).message);
    } finally {
      setIsPending(false);
    }
  }

  return {
    handleDeleteItem,
    isPending
  };
}
