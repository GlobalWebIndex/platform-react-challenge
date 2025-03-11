import { SyntheticEvent } from "react";

/**
 * Function to handle the error when an image is not valid.
 * @param event The event that triggered the error.
 * @param imagePath The path to the image to be displayed in case of an error.
 * @returns Void.
 */
export function handleNonValidImage(
  event: SyntheticEvent<HTMLImageElement>,
  imagePath = "default_placeholder.png"
): void {
  const target = event.target as HTMLImageElement;
  target.onerror = null;
  target.src = imagePath;
}

export function getUserId(): string {
  return import.meta.env.VITE_CAT_SUB_ID || "";
}
