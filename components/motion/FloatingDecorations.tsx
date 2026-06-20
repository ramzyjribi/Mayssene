"use client";

import { m, useReducedMotion } from "motion/react";

const decorations = [
  { symbol: "✦", className: "left-[7%] top-[15%] text-[#d6b85f]", duration: 5.6, delay: 0 },
  { symbol: "✧", className: "left-[17%] top-[68%] text-[#9c6b83]", duration: 6.4, delay: 0.8 },
  { symbol: "✦", className: "right-[9%] top-[18%] text-[#b48dc7]", duration: 5.9, delay: 0.35 },
  { symbol: "✧", className: "right-[19%] top-[73%] text-[#d98aaa]", duration: 7.1, delay: 1.1 },
  { symbol: "·", className: "left-[43%] top-[9%] text-[#97b7a6]", duration: 6.8, delay: 0.55 },
] as const;

export default function FloatingDecorations() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {decorations.map((decoration, index) => (
        <m.span
          key={`${decoration.symbol}-${index}`}
          className={`floating-decoration absolute text-2xl font-bold ${decoration.className}`}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={
            shouldReduceMotion
              ? { opacity: 0.48, scale: 1 }
              : {
                  opacity: [0.32, 0.72, 0.32],
                  y: [0, -9, 0],
                  rotate: [0, 7, 0],
                  scale: [0.9, 1.08, 0.9],
                }
          }
          transition={{
            delay: decoration.delay,
            duration: decoration.duration,
            repeat: shouldReduceMotion ? 0 : Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          {decoration.symbol}
        </m.span>
      ))}
    </div>
  );
}
