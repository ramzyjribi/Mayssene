"use client";

import { m, type Variants } from "motion/react";
import { useEffect, useRef, useState } from "react";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.56, ease: [0.22, 1, 0.36, 1] },
  },
};

type MotionChildrenProps = {
  children: React.ReactNode;
  className?: string;
};

export function RevealSection({
  children,
  className,
  delay = 0,
  amount = 0.2,
}: MotionChildrenProps & { delay?: number; amount?: number }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24, scale: 0.99 }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { delay, duration: 0.64, ease: [0.22, 1, 0.36, 1] },
      }}
      viewport={{ once: true, amount }}
    >
      {children}
    </m.div>
  );
}

export function StaggerContainer({
  children,
  className,
  delay = 0.06,
  stagger = 0.08,
  amount = 0.16,
}: MotionChildrenProps & { delay?: number; stagger?: number; amount?: number }) {
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {children}
    </m.div>
  );
}

export function RevealCard({
  children,
  className = "h-full",
  tapFeedback = true,
}: MotionChildrenProps & { tapFeedback?: boolean }) {
  const [isTapped, setIsTapped] = useState(false);
  const tapTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (tapTimer.current) {
        window.clearTimeout(tapTimer.current);
      }
    },
    [],
  );

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!tapFeedback || (event.pointerType !== "touch" && event.pointerType !== "pen")) {
      return;
    }

    setIsTapped(true);
    if (tapTimer.current) {
      window.clearTimeout(tapTimer.current);
    }
    tapTimer.current = window.setTimeout(() => setIsTapped(false), 650);
  };

  return (
    <m.div
      className={className}
      variants={cardVariants}
      data-tapped={isTapped ? "true" : undefined}
      onPointerDown={handlePointerDown}
      whileTap={tapFeedback ? { scale: 0.992 } : undefined}
    >
      {children}
    </m.div>
  );
}
