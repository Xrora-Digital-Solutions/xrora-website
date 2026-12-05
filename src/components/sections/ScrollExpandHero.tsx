import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import "./scroll-expand-hero.css";

type HeroAction = {
  label: string;
  href: string;
};

interface ScrollExpandHeroProps {
  mediaSrc: string;
  bgImageSrc: string;
  title?: string;
  eyebrow?: string;
  scrollPrompt?: string;
  description: string;
  primaryCta: HeroAction;
  secondaryCta: HeroAction;
}

/**
 * XRORA adaptation of the supplied ScrollExpandMedia component.
 * The scroll-driven image reveal remains the hero's central interaction;
 * the content below it is kept intentionally limited to the hero actions.
 */
export default function ScrollExpandHero({
  mediaSrc,
  bgImageSrc,
  title = "XRORA Digital Studio",
  eyebrow = "DIGITAL SOLUTIONS",
  scrollPrompt = "SCORRI PER ESPLORARE",
  description,
  primaryCta,
  secondaryCta,
}: ScrollExpandHeroProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);
  const [mediaFullyExpanded, setMediaFullyExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartY = useRef(0);
  const titleWords = title.trim().split(/\s+/);
  const firstWord = titleWords[0] ?? "XRORA";
  const restOfTitle = titleWords.slice(1).join(" ");

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const updateViewport = () => setIsMobile(mobileQuery.matches);
    updateViewport();
    mobileQuery.addEventListener("change", updateViewport);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    setPrefersReducedMotion(reducedMotion.matches);
    const updateReducedMotion = () =>
      setPrefersReducedMotion(reducedMotion.matches);
    reducedMotion.addEventListener("change", updateReducedMotion);

    if (reducedMotion.matches) {
      setScrollProgress(1);
      setShowContent(true);
      setMediaFullyExpanded(true);
    }

    return () => {
      mobileQuery.removeEventListener("change", updateViewport);
      reducedMotion.removeEventListener("change", updateReducedMotion);
    };
  }, []);

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (mediaFullyExpanded && event.deltaY < 0 && window.scrollY <= 5) {
        setMediaFullyExpanded(false);
        return;
      }

      if (!mediaFullyExpanded) {
        event.preventDefault();
        const nextProgress = Math.min(
          1,
          Math.max(0, scrollProgress + event.deltaY * 0.0009),
        );
        setScrollProgress(nextProgress);
        if (nextProgress >= 1) {
          setMediaFullyExpanded(true);
          setShowContent(true);
        } else if (nextProgress < 0.75) {
          setShowContent(false);
        }
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartY.current = event.touches[0]?.clientY ?? 0;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (!touchStartY.current) return;
      const touchY = event.touches[0]?.clientY ?? touchStartY.current;
      const deltaY = touchStartY.current - touchY;

      if (mediaFullyExpanded && deltaY < -20 && window.scrollY <= 5) {
        setMediaFullyExpanded(false);
        setShowContent(false);
        event.preventDefault();
      } else if (!mediaFullyExpanded) {
        event.preventDefault();
        const sensitivity = deltaY < 0 ? 0.008 : 0.005;
        const nextProgress = Math.min(
          1,
          Math.max(0, scrollProgress + deltaY * sensitivity),
        );
        setScrollProgress(nextProgress);
        if (nextProgress >= 1) {
          setMediaFullyExpanded(true);
          setShowContent(true);
        } else if (nextProgress < 0.75) {
          setShowContent(false);
        }
        touchStartY.current = touchY;
      }
    };

    const handleTouchEnd = () => {
      touchStartY.current = 0;
    };

    const handleScroll = () => {
      if (!mediaFullyExpanded && window.scrollY > 0) {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mediaFullyExpanded, scrollProgress]);

  const mediaWidth = 300 + scrollProgress * (isMobile ? 650 : 1250);
  const mediaHeight = 400 + scrollProgress * (isMobile ? 200 : 400);
  const textTranslateX = prefersReducedMotion
    ? 0
    : scrollProgress * (isMobile ? 180 : 150);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="scroll-hero"
      data-expanded={mediaFullyExpanded ? "true" : "false"}
    >
      <motion.div
        className="scroll-hero-background"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 - scrollProgress }}
        transition={{ duration: 0.12 }}
        aria-hidden="true"
      >
        <img src={bgImageSrc} alt="" width="492" height="960" />
        <span />
      </motion.div>

      <div className="scroll-hero-stage">
        <div
          className="scroll-hero-media"
          style={{
            width: `${mediaWidth}px`,
            height: `${mediaHeight}px`,
            maxWidth: "95vw",
            maxHeight: "85svh",
          }}
        >
          <img
            src={mediaSrc}
            alt="Aurora boreale sopra un paesaggio montano"
            width="960"
            height="540"
            fetchPriority="high"
          />
          <motion.span
            className="scroll-hero-media-shade"
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 0.7 - scrollProgress * 0.3 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
          />
          <div className="scroll-hero-media-caption" aria-hidden="true">
            <p style={{ transform: `translateX(-${textTranslateX}vw)` }}>
              {eyebrow}
            </p>
            <p style={{ transform: `translateX(${textTranslateX}vw)` }}>
              {scrollPrompt}
            </p>
          </div>
        </div>

        <h1 id="hero-heading" className="scroll-hero-title-wrap">
          <motion.span
            className="scroll-hero-title"
            style={{ transform: `translateX(-${textTranslateX}vw)` }}
          >
            {firstWord}
          </motion.span>
          {restOfTitle && (
            <motion.span
              className="scroll-hero-title scroll-hero-title-rest"
              style={{ transform: `translateX(${textTranslateX}vw)` }}
            >
              {restOfTitle}
            </motion.span>
          )}
        </h1>

        <p className="scroll-hero-instruction" aria-hidden="true">
          <span />
          Scorri per entrare
        </p>
      </div>

      <motion.div
        className="scroll-hero-reveal"
        initial={{ opacity: 0, y: 22 }}
        animate={{
          opacity: showContent ? 1 : 0,
          y: showContent ? 0 : 22,
        }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={!showContent}
        style={{ pointerEvents: showContent ? "auto" : "none" }}
      >
        <div className="scroll-hero-reveal-inner">
          <p className="scroll-hero-kicker">XRORA DIGITAL SOLUTIONS</p>
          <p className="scroll-hero-description">{description}</p>
          <div className="scroll-hero-actions">
            <a className="scroll-hero-action-primary" href={primaryCta.href} tabIndex={showContent ? 0 : -1}>
              {primaryCta.label}
              <span aria-hidden="true">↗</span>
            </a>
            <a className="scroll-hero-action-secondary" href={secondaryCta.href} tabIndex={showContent ? 0 : -1}>
              {secondaryCta.label}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
