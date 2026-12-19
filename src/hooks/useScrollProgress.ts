import { useEffect, useState } from "react";

/**
 * Returns the page scroll progress (0 to 1) and whether the page has scrolled
 * past the top edge. Updates are batched with requestAnimationFrame.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const position = window.scrollY;

      setIsScrolled(position > 12);
      setProgress(
        scrollable > 0 ? Math.min(Math.max(position / scrollable, 0), 1) : 0,
      );
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return { isScrolled, progress };
}
