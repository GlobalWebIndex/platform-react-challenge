import { Service } from "./Service";

interface DeleteItemProps {
  signal: AbortSignal;
  path: string;
}

export async function deleteItem({
  signal,
  path
}: DeleteItemProps): Promise<void> {
  const service = new Service(path);

  try {
    await service.deleteEntity({ signal });
  } catch (error) {
    if ((error as Error).name === "AbortError") {
      console.warn("Request was aborted");
    } else {
      console.error("Error fetching cat images: ", (error as Error).message);
    }
  }
}
