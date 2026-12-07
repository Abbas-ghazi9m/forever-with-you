"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface LoveLetterProps {
  onNext: () => void;
}

const letterText = `To My lovely Chubby...🌸,

I don't know if words will ever be enough to explain what you mean to me.

You bring a kind of happiness into my life that I cannot describe. Even the simplest moments become beautiful when they involve you.

I may not be perfect, and I cannot promise that every day will be easy. But I promise to respect you, support you, make you smile, and keep choosing you.

If I could make one wish, it would be to create countless beautiful memories with you.

You are my favourite person, my sweetest thought, and someone I never want to stop appreciating.

Please do not leave me alone, and please don't betray me. because all i want is true love from you no matter what happens.

we stay togather forever, and we will never be apart. I will always be by your side, and I will always love you.

love me with all your heart, and I will love you with all my heart too.


With all my love,

-Ur good boy ❤️`;

export default function LoveLetter({ onNext }: LoveLetterProps) {
  const [opened, setOpened] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!opened) return;

    let index = 0;

    const timer = window.setInterval(() => {
      index++;

      setDisplayedText(letterText.slice(0, index));

      if (index >= letterText.length) {
        window.clearInterval(timer);
        setFinished(true);
      }
    }, 32);

    return () => window.clearInterval(timer);
  }, [opened]);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#21152f] via-[#49264f] to-[#21152f] px-5 py-12 text-white">

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300/40"
            style={{
              left: `${(i * 37 + 11) % 100}%`,
              top: `${(i * 53 + 7) % 100}%`,
            }}
            animate={{
              y: [0, -25, 0],
              rotate: [0, 20, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4 + (i % 4),
              repeat: Infinity,
              delay: i * 0.2,
            }}
          >
            {i % 2 === 0 ? "🌸" : "♡"}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-xl text-center">

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="flex flex-col items-center"
            >
              <p className="mb-10 text-sm tracking-[0.3em] text-pink-200">
                A LITTLE SOMETHING FOR YOU
              </p>

              <motion.button
                onClick={() => setOpened(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative flex h-48 w-72 items-center justify-center rounded-xl border border-pink-200/40 bg-gradient-to-br from-pink-300 to-rose-500 shadow-[0_0_70px_rgba(255,105,150,0.35)] sm:h-56 sm:w-96"
                aria-label="Open your love letter"
              >
                <span className="text-6xl">💌</span>

                <motion.div
                  className="absolute -top-7 text-4xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  💗
                </motion.div>

                <span className="absolute bottom-4 text-sm font-medium tracking-widest text-white">
                  FOR MY CHUBBY
                </span>
              </motion.button>

              <motion.p
                className="mt-10 text-pink-100"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Tap the envelope to open your surprise ✨
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="rounded-2xl border border-pink-200/40 bg-[#fff8fc] p-6 text-left text-[#512b45] shadow-[0_0_70px_rgba(255,160,190,0.25)] sm:p-10"
            >
              <div className="mb-6 text-center">
                <span className="text-4xl">🌸</span>
                <h2 className="mt-3 font-serif text-2xl text-rose-600 sm:text-3xl">
                  A Letter For You
                </h2>
                <div className="mx-auto mt-4 h-px w-24 bg-rose-300" />
              </div>

              <p className="whitespace-pre-wrap font-serif text-base leading-8 sm:text-lg">
                {displayedText}
                {!finished && (
                  <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="ml-1 text-rose-500"
                  >
                    |
                  </motion.span>
                )}
              </p>

              {finished && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 text-center"
                >
                  <div className="mb-5 text-3xl">❤️</div>

                  <button
                    onClick={onNext}
                    className="rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-105"
                  >
                    Continue Our Story ✨
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}