"use client";

import { useEffect } from "react";
import {
  motion,
  stagger,
  useAnimate,
  useInView,
  useReducedMotion,
} from "motion/react";

import { cn } from "@/lib/utils";

const defaultRevealText =
  "ForgeUI is a beautifully designed component library built with Tailwind CSS and Motion.";

const TextReveal = ({
  text = defaultRevealText,
  className,
  filter = true,
  duration = 0.45,
  staggerDelay = 0.05,
}: {
  text?: string;
  className?: string;
  filter?: boolean;
  duration?: number;
  staggerDelay?: number;
}) => {
  const [scope, animate] = useAnimate();
  const isInView = useInView(scope, { once: true, margin: "-60px" });
  const shouldReduceMotion = useReducedMotion();
  const textArray = text.split(" ");

  useEffect(() => {
    if (!isInView && !shouldReduceMotion) return;

    if (shouldReduceMotion) {
      animate("span", { opacity: 1, filter: "none" }, { duration: 0 });
      return;
    }

    animate(
      "span",
      {
        opacity: 1,
        filter: filter ? "blur(0px)" : "none",
      },
      {
        duration,
        delay: stagger(staggerDelay),
        ease: "easeOut",
      },
    );
  }, [animate, duration, filter, isInView, shouldReduceMotion, staggerDelay]);

  if (shouldReduceMotion) {
    return <p className={cn("leading-relaxed", className)}>{text}</p>;
  }

  return (
    <div className={cn("leading-relaxed", className)}>
      <span className="sr-only">{text}</span>
      <motion.div ref={scope} aria-hidden="true">
        {textArray.map((word, idx) => (
          <motion.span
            key={`${word}-${idx}`}
            className="inline-block"
            style={{
              filter: filter ? "blur(8px)" : "none",
              marginRight: "0.28em",
              opacity: 0,
            }}
          >
            {word}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
};

export default TextReveal;
