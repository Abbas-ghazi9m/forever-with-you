"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, ArrowRight } from "lucide-react";

interface JourneyScreenProps {
  onNext: () => void;
}

export default function JourneyScreen({ onNext }: JourneyScreenProps) {
  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#21152f] px-6 text-center text-white">

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#71466f_0%,_#30203e_55%,_#160f23_100%)]" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute h-[450px] w-[450px] rounded-full border border-pink-200/10"
      />

      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute h-64 w-64 rounded-full bg-pink-400/20 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-md">

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-10 flex justify-center"
        >
          <Sparkles size={45} className="text-pink-200" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-5 text-xs uppercase tracking-[0.4em] text-pink-200"
        >
          Chapter 01 · A little story
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="font-serif text-4xl leading-tight sm:text-5xl"
        >
          Every beautiful story
          <br />
          begins somewhere...
        </motion.h1>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ delay: 2, duration: 1 }}
          className="mx-auto my-8 h-[2px] bg-pink-300"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="text-lg leading-9 text-pink-100/80"
        >
          Sometimes, someone enters your life
          <br />
          and slowly becomes your favourite
          <br />
          part of every single day.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
          className="mt-10 flex justify-center"
        >
          <Heart
            size={35}
            fill="#ff9fcb"
            stroke="#ff9fcb"
            className="animate-pulse"
          />
        </motion.div>

        <motion.button
          onClick={onNext}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="mt-12 flex items-center gap-3 mx-auto rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-9 py-4 font-medium shadow-[0_0_35px_rgba(255,120,180,0.3)]"
        >
          Continue our story
          <ArrowRight size={18} />
        </motion.button>

      </div>
    </main>
  );
}