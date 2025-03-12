import { useEffect } from "react";

export function useScrollToTop(): { scrollToTop: () => void } {
  function scrollToTop(): void {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth"
    });
  }

  useEffect(() => {
    scrollToTop();
  }, []);

  return { scrollToTop };
}
