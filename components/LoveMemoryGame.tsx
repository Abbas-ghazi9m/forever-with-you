"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Sparkles, Heart } from "lucide-react";

interface Props {
  onNext: () => void;
}

const symbols = ["🌸", "💗", "🧸", "🌙", "🎀", "💌"];

function createCards() {
  return [...symbols, ...symbols]
    .map((symbol, index) => ({
      id: index,
      symbol,
    }))
    .sort(() => Math.random() - 0.5);
}

export default function LoveMemoryGame({ onNext }: Props) {
  const [cards, setCards] = useState(createCards);
  const [selected, setSelected] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const lockRef = useRef(false);

  const handleCardClick = (index: number) => {
    if (
      lockRef.current ||
      selected.includes(index) ||
      matched.includes(index)
    ) {
      return;
    }

    if (selected.length === 0) {
      setSelected([index]);
      return;
    }

    const firstIndex = selected[0];

    setSelected([firstIndex, index]);
    setMoves((previous) => previous + 1);

    lockRef.current = true;
    setLocked(true);

    if (cards[firstIndex].symbol === cards[index].symbol) {
      window.setTimeout(() => {
        setMatched((previous) => [...previous, firstIndex, index]);
        setSelected([]);
        lockRef.current = false;
        setLocked(false);
      }, 650);
    } else {
      window.setTimeout(() => {
        setSelected([]);
        lockRef.current = false;
        setLocked(false);
      }, 1000);
    }
  };

  const restartGame = () => {
    setCards(createCards());
    setSelected([]);
    setMatched([]);
    setMoves(0);
    setLocked(false);
    lockRef.current = false;
  };

  const completed = matched.length === 12;

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#21152f] px-5 py-10 text-white">

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#75436e_0%,_#30203e_55%,_#160f23_100%)]" />

      <div className="relative z-10 mx-auto w-full max-w-lg">

        {/* Header */}

        <header className="mb-8 text-center">

          <Sparkles
            size={38}
            className="mx-auto mb-5 text-pink-200"
          />

          <p className="mb-3 text-xs tracking-[0.4em] text-pink-200">
            CHAPTER 04 · MEMORY GAME
          </p>

          <h1 className="font-serif text-4xl">
            Our Little Memories
          </h1>

          <p className="mt-4 text-sm text-pink-100/70">
            Find all six matching pairs, Chubby! 🥰
          </p>

        </header>

        {/* Statistics */}

        <div className="mb-6 grid grid-cols-2 gap-4">

          <div className="rounded-2xl border border-pink-200/20 bg-white/5 p-4 text-center">

            <Heart className="mx-auto mb-2 text-pink-300" />

            <p className="text-xs text-pink-100/60">
              MATCHED PAIRS
            </p>

            <p className="text-2xl font-bold">
              {matched.length / 2}/6
            </p>

          </div>

          <div className="rounded-2xl border border-pink-200/20 bg-white/5 p-4 text-center">

            <Sparkles className="mx-auto mb-2 text-pink-300" />

            <p className="text-xs text-pink-100/60">
              TOTAL MOVES
            </p>

            <p className="text-2xl font-bold">
              {moves}
            </p>

          </div>

        </div>

        {/* Memory Grid */}

        <div className="grid grid-cols-3 gap-3 sm:gap-4">

          {cards.map((card, index) => {

            const isFlipped =
              selected.includes(index) ||
              matched.includes(index);

            const isMatched = matched.includes(index);

            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={() => handleCardClick(index)}
                disabled={isMatched || locked || completed}
                whileTap={{ scale: 0.94 }}
                className="relative aspect-square w-full"
                style={{ perspective: 1000 }}
              >

                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                  className="relative h-full w-full"
                >

                  {/* Hidden side */}

                  <div
                    style={{
                      backfaceVisibility: "hidden",
                    }}
                    className="absolute inset-0 flex items-center justify-center rounded-2xl border border-pink-200/20 bg-gradient-to-br from-[#75466f] to-[#38243f] shadow-lg"
                  >

                    <span className="text-3xl text-pink-200">
                      ✿
                    </span>

                  </div>

                  {/* Revealed side */}

                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                    className={`absolute inset-0 flex items-center justify-center rounded-2xl border ${
                      isMatched
                        ? "border-green-300/40 bg-green-300/10"
                        : "border-pink-200/30 bg-pink-300/10"
                    }`}
                  >

                    <span className="text-4xl">
                      {card.symbol}
                    </span>

                  </div>

                </motion.div>

              </motion.button>
            );
          })}

        </div>

        {/* Instructions */}

        <p className="mt-7 text-center text-xs leading-6 text-pink-100/50">
          Find two identical symbols to make a pair.
          <br />
          Remember where each little surprise hides! 🌸
        </p>

        {/* Restart */}

        {!completed && (
          <button
            onClick={restartGame}
            className="mx-auto mt-7 flex items-center gap-2 rounded-full border border-pink-200/20 px-6 py-3 text-sm text-pink-100/80"
          >
            <RefreshCw size={16} />
            Restart Game
          </button>
        )}

        {/* Completion */}

        <AnimatePresence>

          {completed && (

            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="mt-8 rounded-3xl border border-pink-200/20 bg-pink-200/10 p-7 text-center backdrop-blur-xl"
            >

              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <span className="text-6xl">💞💕</span>
              </motion.div>

              <h2 className="mt-5 font-serif text-3xl text-pink-200">
                You're amazing!
              </h2>

              <p className="mt-4 text-sm leading-7 text-pink-100/80">
                You found every matching pair!
                <br />
                Maybe we should create
                <br />
                a million more memories together. ❤️
              </p>

              <p className="mt-4 text-xs text-pink-200/60">
                Completed in {moves} moves.
              </p>

              <button
                onClick={onNext}
                className="mt-7 w-full rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-4 font-semibold"
              >
                NEXT SURPRISE →
              </button>

            </motion.div>

          )}

        </AnimatePresence>

      </div>
    </main>
  );
}