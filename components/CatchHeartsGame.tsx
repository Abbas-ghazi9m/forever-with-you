"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Timer, Trophy, RefreshCw } from "lucide-react";

interface Props {
  onNext: () => void;
}

interface FallingHeart {
  id: number;
  left: number;
  size: number;
}

export default function CatchHeartsGame({ onNext }: Props) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [hearts, setHearts] = useState<FallingHeart[]>([]);
  const [status, setStatus] = useState<
    "ready" | "playing" | "won" | "lost"
  >("ready");

  const nextId = useRef(0);

  useEffect(() => {
    if (status !== "playing") return;

    const timer = window.setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          setStatus("lost");
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    const spawner = window.setInterval(() => {
      const heart: FallingHeart = {
        id: nextId.current++,
        left: 5 + Math.random() * 85,
        size: 25 + Math.random() * 15,
      };

      setHearts((previous) => [...previous, heart]);
    }, 700);

    return () => {
      window.clearInterval(timer);
      window.clearInterval(spawner);
    };
  }, [status]);

  const catchHeart = (id: number) => {
    if (status !== "playing") return;

    setHearts((previous) =>
      previous.filter((heart) => heart.id !== id)
    );

    setScore((previous) => {
      const next = previous + 1;

      if (next >= 10) {
        setStatus("won");
      }

      return next;
    });
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setHearts([]);
    setStatus("playing");
  };

  return (
    <main className="relative flex min-h-[100svh] flex-col items-center overflow-hidden bg-[#21152f] px-5 py-10 text-white">

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#75436e_0%,_#30203e_55%,_#160f23_100%)]" />

      <div className="relative z-10 w-full max-w-lg">

        <header className="mb-8 text-center">
          <p className="mb-3 text-xs tracking-[0.4em] text-pink-200">
            CHAPTER 03 · MINI GAME
          </p>

          <h1 className="font-serif text-4xl">
            Catch My Hearts
          </h1>

          <p className="mt-3 text-sm text-pink-100/70">
            Collect 10 hearts before time runs out! 💗
          </p>
        </header>

        <div className="mb-5 grid grid-cols-2 gap-4">

          <div className="rounded-2xl border border-pink-200/20 bg-white/5 p-4 text-center">
            <Heart className="mx-auto mb-2 text-pink-300" />
            <p className="text-xs text-pink-100/60">HEARTS</p>
            <p className="text-2xl font-bold">{score}/10</p>
          </div>

          <div className="rounded-2xl border border-pink-200/20 bg-white/5 p-4 text-center">
            <Timer className="mx-auto mb-2 text-pink-300" />
            <p className="text-xs text-pink-100/60">TIME LEFT</p>
            <p className="text-2xl font-bold">{timeLeft}s</p>
          </div>

        </div>

        <div className="relative h-[430px] overflow-hidden rounded-3xl border border-pink-200/20 bg-[#34203f]/80 shadow-[0_0_50px_rgba(255,120,180,0.12)]">

          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,160,210,0.13),_transparent_65%)]" />

          {status === "playing" && (
            <AnimatePresence>
              {hearts.map((heart) => (
                <motion.button
                  key={heart.id}
                  type="button"
                  aria-label="Catch heart"
                  initial={{ y: -50, opacity: 0 }}
                  animate={{ y: 480, opacity: [1, 1, 0.8] }}
                  transition={{
                    duration: 3.5,
                    ease: "linear",
                  }}
                  onAnimationComplete={() => {
                    setHearts((previous) =>
                      previous.filter((item) => item.id !== heart.id)
                    );
                  }}
                  onPointerDown={(event) => {
                    event.stopPropagation();
                    catchHeart(heart.id);
                  }}
                  style={{
                    left: `${heart.left}%`,
                    fontSize: heart.size,
                  }}
                  className="absolute top-0 z-20 cursor-pointer touch-manipulation text-pink-300 drop-shadow-[0_0_12px_rgba(255,100,180,0.8)]"
                >
                  ❤️
                </motion.button>
              ))}
            </AnimatePresence>
          )}

          {status === "ready" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">

              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart size={75} fill="#ff9fcb" stroke="#ff9fcb" />
              </motion.div>

              <h2 className="mt-7 font-serif text-3xl">
                Ready, Chubby?
              </h2>

              <p className="mt-3 text-sm leading-7 text-pink-100/70">
                Tap the falling hearts.
                <br />
                Collect 10 before the timer ends!
              </p>

              <button
                onClick={startGame}
                className="mt-8 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-10 py-4 font-semibold"
              >
                START GAME 💗
              </button>

            </div>
          )}

          {(status === "won" || status === "lost") && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#21152f]/95 p-8 text-center backdrop-blur-md">

              {status === "won" ? (
                <>
                  <Trophy size={65} className="text-yellow-300" />

                  <h2 className="mt-6 font-serif text-3xl text-pink-200">
                    You did it! 😘
                  </h2>

                  <p className="mt-4 leading-7 text-pink-100/80">
                    You collected all my hearts!
                    <br />
                    But remember...
                    <br />
                    my favourite heart is yours. ❤️
                  </p>

                  <button
                    onClick={onNext}
                    className="mt-8 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-8 py-4 font-semibold"
                  >
                    NEXT SURPRISE →
                  </button>
                </>
              ) : (
                <>
                  <span className="text-6xl">🥺</span>

                  <h2 className="mt-6 font-serif text-3xl">
                    Almost there!
                  </h2>

                  <p className="mt-3 text-pink-100/70">
                    You caught {score} hearts.
                    <br />
                    Let's try again, Chubby!
                  </p>

                  <button
                    onClick={startGame}
                    className="mt-8 flex items-center gap-2 rounded-full bg-pink-400 px-8 py-4 font-semibold"
                  >
                    <RefreshCw size={18} />
                    TRY AGAIN
                  </button>
                </>
              )}

            </div>
          )}

        </div>

        <p className="mt-6 text-center text-xs tracking-widest text-pink-100/40">
          EVERY HEART HAS A LITTLE LOVE INSIDE 🌸
        </p>

      </div>
    </main>
  );
}