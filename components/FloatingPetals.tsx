"use client";

import { motion } from "framer-motion";

const petals = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: (i * 47 + 13) % 100,
  delay: (i % 8) * 0.8,
  duration: 8 + (i % 6) * 2,
  size: 12 + (i % 5) * 4,
}));

export default function FloatingPetals() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute top-[-30px] text-pink-200 opacity-70"
          style={{
            left: `${petal.left}%`,
            fontSize: `${petal.size}px`,
          }}
          initial={{ y: -30, opacity: 0 }}
          animate={{
            y: "110vh",
            x: [0, 25, -20, 15, 0],
            rotate: [0, 180, 360],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          🌸
        </motion.div>
      ))}
    </div>
  );
}