"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, ArrowRight } from "lucide-react";

interface ReasonsScreenProps {
  onNext: () => void;
}

const reasons = [
  {
    title: "Your Smile",
    message: "Your smile has a magical way of making even my hardest days beautiful. 🌸",
    emoji: "🥰",
  },
  {
    title: "Your Cuteness",
    message: "I don't think you understand just how adorable you are to me. 🧸",
    emoji: "💕",
  },
  {
    title: "Your Personality",
    message: "There is something about the way you are that makes you so special.",
    emoji: "✨",
  },
  {
    title: "Your Voice",
    message: "I could listen to you talk about absolutely anything. 🎀",
    emoji: "💗",
  },
  {
    title: "Your Presence",
    message: "Even an ordinary moment becomes special when you're around.",
    emoji: "🌷",
  },
  {
    title: "Your Little Things",
    message: "It's the little things you do that make me smile the most.",
    emoji: "🥹",
  },
  {
    title: "Your Heart",
    message: "I admire the beautiful person you are inside and out.",
    emoji: "❤️",
  },
  {
    title: "Your Happiness",
    message: "Seeing you happy is one of my favourite feelings.",
    emoji: "🌻",
  },
  {
    title: "Our Moments",
    message: "Every little moment with you deserves a special place in my heart.",
    emoji: "💌",
  },
  {
    title: "Simply YOU",
    message: "I don't need a thousand reasons. Being yourself is already enough. ❤️",
    emoji: "♾️",
  },
];

export default function ReasonsScreen({ onNext }: ReasonsScreenProps) {
  const [opened, setOpened] = useState<number[]>([]);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const completed = opened.length === reasons.length;

  const toggleCard = (index: number) => {
    setOpened((previous) =>
      previous.includes(index)
        ? previous
        : [...previous, index]
    );

    setActiveCard((previous) =>
      previous === index ? null : index
    );
  };

  return (
    <main className="relative min-h-[100svh] overflow-hidden bg-[#21152f] px-5 py-12 text-white">

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#75466f_0%,_#30203e_50%,_#160f23_100%)]" />

      <div className="relative z-10 mx-auto max-w-lg">

        <div className="mb-8 text-center">

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mb-5 flex justify-center"
          >
            <Heart size={38} fill="#ff9fcb" stroke="#ff9fcb" />
          </motion.div>

          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-pink-200">
            Chapter 02 · Little Love Notes
          </p>

          <h1 className="font-serif text-4xl leading-tight">
            10 Things I Adore
            <br />
            About You
          </h1>

          <p className="mt-4 text-sm leading-7 text-pink-100/70">
            Each little card holds something
            <br />
            I want you to know. 🌸
          </p>

        </div>

        {/* Progress */}

        <div className="mb-8 rounded-2xl border border-pink-200/10 bg-white/5 p-4 backdrop-blur-xl">

          <div className="mb-3 flex justify-between text-sm">
            <span className="text-pink-100">
              Little surprises opened
            </span>

            <span className="font-semibold text-pink-200">
              {opened.length}/10
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-white/10">

            <motion.div
              animate={{ width: `${opened.length * 10}%` }}
              className="h-full rounded-full bg-gradient-to-r from-pink-400 to-rose-400"
            />

          </div>
        </div>

        {/* Cards */}

        <div className="grid grid-cols-2 gap-4">

          {reasons.map((reason, index) => {

            const isOpened = opened.includes(index);
            const isActive = activeCard === index;

            return (
              <div
                key={index}
                className="perspective-[1000px] h-44"
              >

                <motion.button
                  type="button"
                  onClick={() => toggleCard(index)}
                  whileTap={{ scale: 0.96 }}
                  animate={{ rotateY: isActive ? 180 : 0 }}
                  transition={{ duration: 0.65 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative h-full w-full rounded-2xl text-center"
                >

                  {/* Front */}

                  <div
                    style={{ backfaceVisibility: "hidden" }}
                    className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-pink-200/20 bg-gradient-to-br from-[#704366] to-[#30203e] p-3 shadow-lg"
                  >

                    <span className="mb-3 text-3xl">
                      {isOpened ? "💗" : "🌸"}
                    </span>

                    <span className="text-sm font-medium text-pink-100">
                      {isOpened ? reason.title : `Little Note ${index + 1}`}
                    </span>

                    <span className="mt-3 text-xs text-pink-200/60">
                      {isOpened ? "Tap to reveal" : "Tap to open"}
                    </span>

                  </div>

                  {/* Back */}

                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                    className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-pink-200/30 bg-gradient-to-br from-[#a75c85] to-[#563252] p-3"
                  >

                    <span className="mb-2 text-2xl">
                      {reason.emoji}
                    </span>

                    <p className="text-xs leading-5 text-white">
                      {reason.message}
                    </p>

                  </div>

                </motion.button>

              </div>
            );
          })}

        </div>

        {/* Completion */}

        <AnimatePresence>

          {completed && (

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="mt-10 rounded-3xl border border-pink-200/20 bg-pink-200/10 p-7 text-center backdrop-blur-xl"
            >

              <Sparkles className="mx-auto mb-4 text-pink-200" size={35} />

              <h2 className="font-serif text-2xl text-pink-100">
                You opened all 10! 💕
              </h2>

              <p className="mt-3 text-sm leading-7 text-pink-100/70">
                And believe me...
                <br />
                these are just a few of the reasons.
                <br />
                There are countless more. ❤️
              </p>

              <button
                onClick={onNext}
                className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-4 font-medium"
              >
                Discover what's next
                <ArrowRight size={18} />
              </button>

            </motion.div>

          )}

        </AnimatePresence>

        <p className="mt-10 text-center text-xs tracking-widest text-pink-100/40">
          MADE WITH LOVE · JUST FOR CHUBBY
        </p>

      </div>
    </main>
  );
}