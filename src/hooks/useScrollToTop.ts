import { useCallback, useEffect } from "react";

export function useScrollToTop(): { scrollToTop: () => void } {
  const scrollToTop = useCallback((): void => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth"
    });
  }, []);

  useEffect(() => {
    scrollToTop();
  }, [scrollToTop]);

  return { scrollToTop };
}
