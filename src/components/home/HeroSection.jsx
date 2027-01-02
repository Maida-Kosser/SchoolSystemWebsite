import SchoolButton from "../common/SchoolButton";
import { AnimatePresence, motion } from "framer-motion";
import { image, slides } from "../../data/school";
import useCarousel from "../../hooks/useCarousel";

export default function Hero() {
  const {
    activeIndex,
    setActiveIndex,
    isPaused,
    setIsPaused,
    setIsInteracting,
    moveSlide,
    prefersReducedMotion,
  } = useCarousel(slides.length);
  const slide = slides[activeIndex];
  return (
    <section
      id="home"
      className="hero"
      aria-label="School highlights"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocusCapture={() => setIsInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setIsInteracting(false);
      }}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={slide.image}
          src={image(slide.image)}
          alt={slide.alt}
          className="hero-image"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
        />
      </AnimatePresence>
      <motion.div
        key={slide.title}
        className="hero-caption"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <h1>
          <span
            className={
              activeIndex === 0 && !prefersReducedMotion
                ? "hero-typewriter"
                : undefined
            }
          >
            {slide.title}
          </span>
        </h1>
        <p>{slide.description}</p>
        <div className="hero-actions">
          <SchoolButton
            as="a"
            href="?page=admissions"
            className="hero-action"
            radius="sm"
            size="lg"
          >
            Apply for Admission
          </SchoolButton>
          {activeIndex !== 0 && (
            <SchoolButton
              as="a"
              href={slide.href}
              variant="bordered"
              className="hero-secondary"
              radius="sm"
              size="lg"
            >
              {slide.action}
            </SchoolButton>
          )}
        </div>
      </motion.div>
      <SchoolButton
        isIconOnly
        variant="light"
        className="carousel-control previous"
        aria-label="Previous slide"
        onPress={() => moveSlide(-1)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </SchoolButton>
      <SchoolButton
        isIconOnly
        variant="light"
        className="carousel-control next"
        aria-label="Next slide"
        onPress={() => moveSlide(1)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </SchoolButton>
      <div className="carousel-indicators" aria-label="Choose a slide">
        {slides.map((item, index) => (
          <SchoolButton
            key={item.title}
            isIconOnly
            variant="light"
            className={`indicator ${activeIndex === index ? "selected" : ""}`}
            aria-label={`Show slide ${index + 1}`}
            aria-pressed={activeIndex === index}
            onPress={() => setActiveIndex(index)}
          >
            <span />
          </SchoolButton>
        ))}
      </div>
      {!prefersReducedMotion && (
        <SchoolButton
          variant="light"
          className="carousel-pause"
          size="sm"
          onPress={() => setIsPaused(!isPaused)}
        >
          {isPaused ? "Play slides" : "Pause slides"}
        </SchoolButton>
      )}
    </section>
  );
}
