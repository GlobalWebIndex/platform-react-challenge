import { SyntheticEvent } from "react";
import { ENV_VARS } from "../constants/config";
import { getEnvVar } from "./envHelpers";

/**
 * Function to handle the error when an image is not valid and show a placeholder image.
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
  return getEnvVar(ENV_VARS.CAT_SUB_ID) || "";
}

export function getCatApiKey(): string {
  return getEnvVar(ENV_VARS.CAT_API_KEY) || "";
}

export function hasRestrictionsInAPI(): boolean {
  return getUserId() === "" || getCatApiKey() === "";
}
