import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function useCarousel(slideCount, interval = 4000) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || isInteracting || prefersReducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slideCount);
    }, interval);
    return () => window.clearInterval(timer);
  }, [
    activeIndex,
    interval,
    isInteracting,
    isPaused,
    prefersReducedMotion,
    slideCount,
  ]);

  function moveSlide(direction) {
    setActiveIndex(
      (current) => (current + direction + slideCount) % slideCount,
    );
  }

  return {
    activeIndex,
    setActiveIndex,
    isPaused,
    setIsPaused,
    setIsInteracting,
    moveSlide,
    prefersReducedMotion,
  };
}
