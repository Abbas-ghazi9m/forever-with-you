"use client";

import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useEffect } from "react";
import { Heart, Sparkles, Stars } from "lucide-react";

const petals = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: (i * 37 + 11) % 100,
  duration: 8 + (i % 6) * 2,
  delay: (i % 8) * 0.7,
}));

export default function CelebrationScreen() {

  useEffect(() => {
    const colors = [
      "#ff8fbd",
      "#ffc4dc",
      "#d9a5ff",
      "#ffffff",
      "#ff5277",
    ];

    const end = Date.now() + 8000;

    const timer = window.setInterval(() => {
      confetti({
        particleCount: 7,
        spread: 90,
        startVelocity: 35,
        gravity: 0.8,
        origin: {
          x: Math.random(),
          y: 0.65,
        },
        colors,
      });

      if (Date.now() >= end) {
        window.clearInterval(timer);
      }
    }, 150);

    // Initial celebration burst

    confetti({
      particleCount: 120,
      spread: 110,
      origin: { y: 0.6 },
      colors,
    });

    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#21152f] px-5 py-12 text-center text-white">

      {/* Cinematic background */}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#75436e_0%,_#30203e_55%,_#160f23_100%)]" />

      {/* Glowing atmosphere */}

      <motion.div
        className="absolute left-[-100px] top-[-100px] h-80 w-80 rounded-full bg-pink-400/20 blur-[100px]"
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <motion.div
        className="absolute bottom-[-100px] right-[-100px] h-80 w-80 rounded-full bg-purple-400/20 blur-[100px]"
        animate={{ scale: [1.3, 1, 1.3] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      {/* Falling Sakura */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {petals.map((petal) => (
          <motion.div
            key={petal.id}
            className="absolute -top-8 text-pink-200/70"
            style={{ left: `${petal.left}%` }}
            animate={{
              y: "110vh",
              x: [0, 30, -20, 15],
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

      {/* Floating hearts */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 12 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-[-40px] text-rose-300/50"
            style={{ left: `${(i * 43 + 7) % 100}%` }}
            animate={{
              y: [0, -900],
              x: [0, 20, -20, 0],
              opacity: [0, 0.8, 0.8, 0],
              rotate: [0, 25, -25, 0],
            }}
            transition={{
              duration: 8 + (i % 5) * 2,
              delay: i * 0.7,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {/* Main celebration */}

      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 mx-auto w-full max-w-md"
      >

        {/* Main heart */}

        <motion.div
          animate={{
            scale: [1, 1.18, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="mb-9 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-pink-400/30 blur-3xl" />

            <Heart
              size={110}
              fill="#ff9fcb"
              stroke="#ff9fcb"
              className="relative drop-shadow-[0_0_45px_rgba(255,100,180,0.8)]"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Sparkles
            size={35}
            className="mx-auto mb-6 text-pink-200"
          />
        </motion.div>

        <p className="mb-5 text-xs tracking-[0.4em] text-pink-200">
          A NEW CHAPTER BEGINS
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="font-serif text-5xl leading-tight sm:text-6xl"
        >
          YAYYYYY!
          <br />
          🥹❤️
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-8 text-xl leading-9 text-pink-100"
        >
          Chubby, you just made
          <br />
          my world more beautiful.
        </motion.p>

        <div className="my-9 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
        >
          <p className="text-base leading-8 text-pink-100/80">
            Let's start this new chapter together, with
            <br />
            more love,
            <br />
            more moments,
            <br />
            and countless beautiful memories.
          </p>
        </motion.div>

        {/* Signature */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5 }}
          className="mt-12"
        >
          <Stars
            size={23}
            className="mx-auto mb-5 text-pink-200"
          />

          <p className="font-serif text-3xl italic text-pink-200">
            Forever Yours,
          </p>

          <p className="mt-3 text-lg tracking-widest">
            Good Boy ❤️
          </p>
        </motion.div>

        <p className="mt-12 text-xs tracking-[0.3em] text-pink-100/40">
          MADE WITH ALL MY HEART 🌸
        </p>

      </motion.div>

    </main>
  );
}