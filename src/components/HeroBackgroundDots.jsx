import React from "react";
import { motion } from "framer-motion";

const DOTS = [
  { size: 18, x: 10, y: 30, delay: 0, duration: 4, opacity: 0.25 },
  { size: 12, x: 40, y: 80, delay: 0.5, duration: 3.2, opacity: 0.18 },
  { size: 22, x: 30, y: 140, delay: 1, duration: 5, opacity: 0.22 },
  { size: 14, x: 60, y: 200, delay: 0.2, duration: 4.5, opacity: 0.15 },
  { size: 10, x: 20, y: 250, delay: 0.7, duration: 3.7, opacity: 0.2 },
  { size: 16, x: 55, y: 320, delay: 1.2, duration: 4.2, opacity: 0.18 },
  { size: 20, x: 5, y: 380, delay: 0.9, duration: 5.3, opacity: 0.22 },
];

const floatY = {
  animate: (i) => ({
    y: [0, -18, 0, 18, 0],
    x: [0, 8 * (i % 2 === 0 ? 1 : -1), 0, -8 * (i % 2 === 0 ? 1 : -1), 0],
    transition: {
      duration: DOTS[i].duration,
      delay: DOTS[i].delay,
      repeat: Infinity,
      repeatType: "loop",
      ease: "easeInOut",
    },
  }),
};

const HeroBackgroundDots = () => (
  <div
    className="pointer-events-none absolute left-0 top-0 h-full w-32 sm:w-40 md:w-56 lg:w-64 z-0"
    aria-hidden="true"
    style={{ filter: "blur(0.5px)" }}
  >
    {DOTS.map((dot, i) => (
      <motion.div
        key={i}
        custom={i}
        variants={floatY}
        animate="animate"
        className="absolute rounded-full shadow-lg"
        style={{
          width: dot.size,
          height: dot.size,
          left: dot.x,
          top: dot.y,
          background: "rgba(59,130,246,0.7)", // blue-500 with opacity
          opacity: dot.opacity,
          boxShadow: `0 0 16px 4px rgba(59,130,246,0.5)`,
        }}
      />
    ))}
  </div>
);

export default HeroBackgroundDots;
