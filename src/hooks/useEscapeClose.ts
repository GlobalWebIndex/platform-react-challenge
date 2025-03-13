import { useEffect } from "react";

export function useEscapeClose(closeModalFn: () => void): void {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        closeModalFn();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return (): void => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeModalFn]);
}
