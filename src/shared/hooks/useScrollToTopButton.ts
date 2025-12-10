import { useEffect, useState, useCallback } from 'react';

export function useScrollToTopButton(threshold: number = 300) {
  const [isVisible, setIsVisible] = useState(false);

  const handleScroll = useCallback(() => {
    const scrolled = window.scrollY;
    setIsVisible(scrolled > threshold);
  }, [threshold]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return { isVisible, scrollToTop };
}
