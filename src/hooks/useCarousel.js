import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function useCarousel(slideCount, interval = 4000) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pointerPaused, setPointerPaused] = useState(false);
  const [keyboardPaused, setKeyboardPaused] = useState(false);
  const resumeTimer = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (pointerPaused || keyboardPaused || prefersReducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slideCount);
    }, interval);
    return () => window.clearInterval(timer);
  }, [
    activeIndex,
    interval,
    pointerPaused,
    keyboardPaused,
    prefersReducedMotion,
    slideCount,
  ]);

  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);

  function pauseForPointer() {
    setPointerPaused(true);
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setPointerPaused(false), 1500);
  }

  function resumeAfterPointer() {
    window.clearTimeout(resumeTimer.current);
    setPointerPaused(false);
  }

  function moveSlide(direction) {
    setActiveIndex(
      (current) => (current + direction + slideCount) % slideCount,
    );
  }

  return {
    activeIndex,
    setActiveIndex,
    pauseForPointer,
    resumeAfterPointer,
    setKeyboardPaused,
    moveSlide,
    prefersReducedMotion,
  };
}
