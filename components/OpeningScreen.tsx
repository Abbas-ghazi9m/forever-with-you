"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import FloatingPetals from "./FloatingPetals";

interface OpeningScreenProps {
  onEnter: () => void;
}

export default function OpeningScreen({ onEnter }: OpeningScreenProps) {
  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#21152f] px-6 text-center text-white">

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#673b70_0%,_#30203e_45%,_#160f23_100%)]" />

      <div className="absolute left-[-100px] top-[-100px] h-72 w-72 rounded-full bg-pink-400/20 blur-[100px]" />

      <div className="absolute bottom-[-100px] right-[-100px] h-72 w-72 rounded-full bg-purple-400/20 blur-[100px]" />

      <FloatingPetals />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="relative z-10 mx-auto flex max-w-md flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mb-8"
        >
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-pink-200/30 bg-pink-200/10 shadow-[0_0_60px_rgba(255,150,200,0.2)] backdrop-blur-xl">
            <Heart size={42} fill="#ff9fcb" stroke="#ff9fcb" />

            <Sparkles
              className="absolute -right-3 -top-2 text-pink-200"
              size={24}
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mb-4 text-xs uppercase tracking-[0.4em] text-pink-200"
        >
          A little world made for you
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="font-serif text-5xl leading-tight sm:text-6xl"
        >
          Somewhere in
          <br />
          this universe...
        </motion.h1>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 90 }}
          transition={{ delay: 2, duration: 1 }}
          className="my-7 h-[1px] bg-pink-300"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 1.2 }}
          className="text-lg leading-8 text-pink-100/80"
        >
          There is one person who makes
          <br />
          my world a little more beautiful.
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3.3, duration: 0.8 }}
          className="mt-9 text-4xl font-semibold text-pink-200"
        >
          Hey, Chubby... 🌸
        </motion.h2>

        <motion.button
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4, duration: 0.8 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="mt-12 rounded-full border border-pink-200/40 bg-gradient-to-r from-pink-400 to-rose-400 px-9 py-4 font-medium tracking-wide text-white shadow-[0_0_35px_rgba(255,120,180,0.35)]"
          onClick={onEnter}
        >
          ENTER MY LITTLE WORLD ❤️
        </motion.button>

        <motion.p
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mt-8 text-xs tracking-widest text-pink-100/50"
        >
          MADE WITH LOVE, JUST FOR YOU
        </motion.p>
      </motion.div>
    </main>
  );
}