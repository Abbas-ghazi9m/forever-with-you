"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Stars } from "lucide-react";

interface Props {
  onYes: () => void;
}

const stars = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  left: (i * 47 + 13) % 100,
  top: (i * 31 + 17) % 100,
  duration: 2 + (i % 4),
  delay: (i % 7) * 0.4,
}));

const petals = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: (i * 37 + 11) % 100,
  duration: 10 + (i % 5) * 2,
  delay: (i % 8) * 0.8,
}));

export default function ProposalScreen({ onYes }: Props) {
  const [showQuestion, setShowQuestion] = useState(false);
  const [thinking, setThinking] = useState(false);

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#160e27] px-5 py-12 text-white">

      {/* Background */}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#593052_0%,_#24152f_50%,_#100b1b_100%)]" />

      <motion.div
        className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-pink-400/10 blur-[100px]"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      <motion.div
        className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-purple-400/20 blur-[100px]"
        animate={{ scale: [1.2, 1, 1.2] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* Stars */}

      <div className="pointer-events-none absolute inset-0">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute h-1 w-1 rounded-full bg-pink-100"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
            }}
            animate={{
              opacity: [0.15, 1, 0.15],
              scale: [0.7, 1.5, 0.7],
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Falling petals */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {petals.map((petal) => (
          <motion.div
            key={petal.id}
            className="absolute -top-8 text-pink-200/70"
            style={{ left: `${petal.left}%` }}
            animate={{
              y: "110vh",
              x: [0, 30, -20, 15, 0],
              rotate: [0, 180, 360],
              opacity: [0, 0.8, 0.8, 0],
            }}
            transition={{
              duration: petal.duration,
              repeat: Infinity,
              delay: petal.delay,
              ease: "linear",
            }}
          >
            🌸
          </motion.div>
        ))}
      </div>

      {/* Main content */}

      <div className="relative z-10 mx-auto w-full max-w-md text-center">

        <AnimatePresence mode="wait">

          {!showQuestion ? (

            <motion.div
              key="introduction"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="flex flex-col items-center"
            >

              <Stars
                size={35}
                className="mb-8 text-pink-200"
              />

              <p className="mb-7 text-xs tracking-[0.4em] text-pink-200">
                CHAPTER 08 · SOMETHING FROM MY HEART
              </p>

              {/* Glowing heart */}

              <motion.div
                animate={{
                  scale: [1, 1.13, 1],
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                <div className="absolute inset-0 rounded-full bg-pink-400/30 blur-3xl" />

                <Heart
                  size={105}
                  fill="#ff8fbd"
                  stroke="#ffb5d2"
                  className="relative drop-shadow-[0_0_40px_rgba(255,100,180,0.7)]"
                />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="mt-12 font-serif text-4xl leading-tight sm:text-5xl"
              >
                Chubby...
                <br />
                There's something
                <br />
                I want to tell you.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="mt-7 text-base leading-8 text-pink-100/70"
              >
                Every little chapter has brought us here.
                <br />
                And now, I want to tell you
                <br />
                something from my heart.
              </motion.p>

              <motion.button
                onClick={() => setShowQuestion(true)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="mt-12 flex items-center gap-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-10 py-4 font-semibold shadow-[0_0_40px_rgba(255,100,180,0.4)]"
              >
                <Sparkles size={19} />
                TELL ME ❤️
              </motion.button>

            </motion.div>

          ) : (

            <AnimatePresence mode="wait">

              {!thinking ? (

                <motion.div
                  key="proposal"
                  initial={{ opacity: 0, scale: 0.8, y: 35 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.8 }}
                >

                  {/* Animated heart */}

                  <motion.div
                    animate={{
                      scale: [1, 1.15, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                  >
                    <Heart
                      size={85}
                      fill="#ff8fbd"
                      stroke="#ffb5d2"
                      className="mx-auto text-pink-200 drop-shadow-[0_0_35px_rgba(255,100,180,0.6)]"
                    />
                  </motion.div>

                  <p className="mt-10 text-xs tracking-[0.4em] text-pink-200">
                    MY ONE LITTLE QUESTION
                  </p>

                  <h1 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl">
                    I Love You,
                    <br />
                    Chubby...
                  </h1>

                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 font-serif text-2xl leading-relaxed text-pink-200 sm:text-3xl"
                  >
                    Will you be my
                    <br />
                    forever person? ❤️
                  </motion.p>

                  <p className="mt-7 text-sm leading-7 text-pink-100/70">
                    I don't promise a perfect story.
                    <br />
                    But I promise to keep choosing you,
                    <br />
                    respecting you and growing with you.
                  </p>

                  <div className="mt-12 flex flex-col gap-4">

                    <motion.button
                      onClick={onYes}
                      whileHover={{
                        scale: 1.05,
                        boxShadow: "0 0 45px rgba(255,100,180,0.65)",
                      }}
                      whileTap={{ scale: 0.94 }}
                      className="w-full rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-8 py-5 text-lg font-bold shadow-[0_0_40px_rgba(255,100,180,0.4)]"
                    >
                      YESSS! ❤️🥹
                    </motion.button>

                    <button
                      onClick={() => setThinking(true)}
                      className="rounded-full border border-pink-200/30 bg-white/5 px-8 py-4 text-sm text-pink-100/80 transition hover:bg-white/10"
                    >
                      I need a little moment 🤭
                    </button>

                  </div>

                </motion.div>

              ) : (

                <motion.div
                  key="thinking"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12"
                >

                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="mb-8 text-7xl"
                  >
                    🥺🌸
                  </motion.div>

                  <h2 className="font-serif text-3xl text-pink-200">
                    Take your time, Chubby.
                  </h2>

                  <p className="mt-6 text-base leading-8 text-pink-100/70">
                    There's no rush.
                    <br />
                    Your feelings matter to me.
                    <br />
                    Whatever your answer,
                    <br />
                    I'll respect it. ❤️
                  </p>

                  <button
                    onClick={() => setThinking(false)}
                    className="mt-10 rounded-full bg-pink-400 px-8 py-4 font-semibold shadow-lg transition hover:scale-105"
                  >
                    Back to my question 💗
                  </button>

                </motion.div>

              )}

            </AnimatePresence>

          )}

        </AnimatePresence>

      </div>

    </main>
  );
}