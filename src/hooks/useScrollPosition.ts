import { useState, useEffect } from 'react';

export const useScrollPosition = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;

      setScrollPosition(position);
      setIsScrolled(position > 24);
      setProgress(scrollable > 0 ? Math.min((position / scrollable) * 100, 100) : 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return { scrollPosition, isScrolled, progress };
};
