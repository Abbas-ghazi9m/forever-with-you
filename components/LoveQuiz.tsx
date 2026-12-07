"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Sparkles,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

interface Props {
  onNext: () => void;
}

const questions = [
  {
    question: "What makes an ordinary day special? 🌸",
    emoji: "🥰",
    options: [
      "A little conversation",
      "A surprise message",
      "A cute smile",
      "Spending time together",
    ],
  },
  {
    question: "If we could enter an anime world, what would we do?",
    emoji: "🌙",
    options: [
      "Watch cherry blossoms fall",
      "Explore a magical kingdom",
      "Go on a cute adventure",
      "Watch the stars together",
    ],
  },
  {
    question: "What's the cutest way to spend a rainy day?",
    emoji: "🌧️",
    options: [
      "Watch anime together",
      "Share silly stories",
      "Enjoy a cozy evening",
      "Exchange cute messages",
    ],
  },
  {
    question: "If I could give you one surprise, what would you choose?",
    emoji: "🎁",
    options: [
      "A handwritten letter",
      "A beautiful flower",
      "A cute teddy bear",
      "A memorable moment together",
    ],
  },
  {
    question: "What should our anime story be called?",
    emoji: "📖",
    options: [
      "Two Hearts, One Story",
      "Forever With You",
      "My Favourite Person",
      "A Thousand Little Moments",
    ],
  },
  {
    question: "What should never disappear from our story?",
    emoji: "💗",
    options: [
      "Our love and care for each other",
      "Our little conversations",
      "Our trust and understanding",
      "Our beautiful memories",
    ],
  },
  {
    question: "And finally, what would make this story beautiful?",
    emoji: "🥹",
    options: [
      "More beautiful moments together",
      "More little surprises and smiles",
      "Always supporting each other",
      "Writing every chapter together",
    ],
  },
];

export default function LoveQuiz({ onNext }: Props) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const selectAnswer = (index: number) => {
    if (answers[current] !== undefined) return;

    const updated = [...answers, index];
    setAnswers(updated);

    window.setTimeout(() => {
      if (current === questions.length - 1) {
        setFinished(true);
      } else {
        setCurrent((previous) => previous + 1);
      }
    }, 650);
  };

  const restart = () => {
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
  };

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#21152f] px-5 py-10 text-white">

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#75436e_0%,_#30203e_55%,_#160f23_100%)]" />

      <div className="relative z-10 mx-auto w-full max-w-lg">

        {!finished ? (
          <>
            <header className="mb-9 text-center">

              <Heart
                size={38}
                fill="#ff9fcb"
                stroke="#ff9fcb"
                className="mx-auto mb-5"
              />

              <p className="mb-3 text-xs tracking-[0.4em] text-pink-200">
                CHAPTER 05 · LITTLE LOVE QUIZ
              </p>

              <h1 className="font-serif text-4xl">
                How Well Do You
                <br />
                Know Our Story?
              </h1>

              <p className="mt-4 text-sm text-pink-100/70">
                Seven little questions, just for you. 🥰
              </p>

            </header>

            {/* Progress */}

            <div className="mb-8">

              <div className="mb-3 flex justify-between text-xs text-pink-100/70">

                <span>
                  QUESTION {current + 1} OF 7
                </span>

                <span>
                  {Math.round(((current + 1) / 7) * 100)}%
                </span>

              </div>

              <div className="h-2 overflow-hidden rounded-full bg-white/10">

                <motion.div
                  animate={{
                    width: `${((current + 1) / 7) * 100}%`,
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-pink-400 to-rose-400"
                />

              </div>

            </div>

            {/* Question */}

            <AnimatePresence mode="wait">

              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >

                <div className="rounded-3xl border border-pink-200/20 bg-white/5 p-6 backdrop-blur-xl">

                  <div className="mb-5 text-center text-5xl">
                    {questions[current].emoji}
                  </div>

                  <h2 className="mb-7 text-center font-serif text-2xl leading-relaxed">
                    {questions[current].question}
                  </h2>

                  <div className="space-y-3">

                    {questions[current].options.map(
                      (option, index) => {

                        const selected = answers[current] === index;

                        return (
                          <motion.button
                            key={index}
                            whileTap={{ scale: 0.97 }}
                            disabled={answers[current] !== undefined}
                            onClick={() => selectAnswer(index)}
                            className={`w-full rounded-2xl border p-4 text-left text-sm transition-all ${
                              selected
                                ? "border-pink-300 bg-pink-400/30 text-white"
                                : "border-pink-200/10 bg-white/5 text-pink-100 hover:border-pink-200/40"
                            }`}
                          >

                            <span className="mr-3 text-pink-200">
                              {String.fromCharCode(65 + index)}.
                            </span>

                            {option}

                          </motion.button>
                        );
                      }
                    )}

                  </div>

                </div>

              </motion.div>

            </AnimatePresence>

            <p className="mt-7 text-center text-xs tracking-widest text-pink-100/40">
              THERE ARE NO WRONG ANSWERS ❤️
            </p>

          </>
        ) : (

          /* Final result */

          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="rounded-3xl border border-pink-200/20 bg-white/5 p-7 text-center backdrop-blur-xl"
          >

            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 8, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-6 text-7xl"
            >
              🥹💗
            </motion.div>

            <Sparkles className="mx-auto mb-4 text-pink-200" size={32} />

            <p className="mb-3 text-xs tracking-[0.4em] text-pink-200">
              QUIZ COMPLETED
            </p>

            <h1 className="font-serif text-4xl">
              You Made It!
            </h1>

            <p className="mt-6 text-base leading-8 text-pink-100/80">
              Chubby, there were no right or wrong answers.
              <br /><br />
              I just wanted to give you seven little
              moments to smile.
              <br /><br />
              Because the best part of our story
              isn't knowing every answer...
              <br />
              It's writing the story together. ❤️
            </p>

            <div className="my-7 rounded-2xl bg-pink-300/10 p-4">

              <p className="text-xs tracking-widest text-pink-200">
                YOUR LITTLE STORY
              </p>

              <p className="mt-2 text-3xl">
                7 / 7 🌸
              </p>

              <p className="mt-2 text-xs text-pink-100/60">
                Seven answers. One beautiful story.
              </p>

            </div>

            <button
              onClick={onNext}
              className="w-full rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-4 font-semibold"
            >
              OPEN MY LETTER 💌
              <ArrowRight className="ml-2 inline" size={18} />
            </button>

            <button
              onClick={restart}
              className="mx-auto mt-5 flex items-center gap-2 text-xs text-pink-100/60"
            >
              <RotateCcw size={14} />
              Play Again
            </button>

          </motion.div>

        )}

      </div>
    </main>
  );
}