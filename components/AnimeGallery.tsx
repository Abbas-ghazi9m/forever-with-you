"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Maximize2,
  X,
} from "lucide-react";

interface Props {
  onNext: () => void;
}

const gallery = [
  {
    image: "/images/anime/sakura.jpg",
    title: "Under the Sakura",
    description: "If I could freeze one moment, it would be one spent with you.",
    emoji: "🌸",
  },
  {
    image: "/images/anime/couple.jpg",
    title: "My Favourite Person",
    description: "In every universe, I would still look for you.",
    emoji: "🥰",
  },
  {
    image: "/images/anime/sunset.jpg",
    title: "Beautiful Moments",
    description: "Ordinary days become extraordinary with you.",
    emoji: "🌅",
  },
  {
    image: "/images/anime/starlight.jpg",
    title: "A Thousand Stars",
    description: "Even the stars cannot compete with your sparkle.",
    emoji: "🌙",
  },
  {
    image: "/images/anime/romance.jpg",
    title: "Little Dreams",
    description: "I have so many beautiful memories left to make with you.",
    emoji: "💗",
  },
  {
    image: "/images/anime/forever.jpg",
    title: "Our Forever",
    description: "I hope our story keeps getting more beautiful.",
    emoji: "♾️",
  },
];

export default function AnimeGallery({ onNext }: Props) {
  const [current, setCurrent] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const next = () => {
    setCurrent((previous) =>
      Math.min(previous + 1, gallery.length - 1)
    );
  };

  const previous = () => {
    setCurrent((previous) =>
      Math.max(previous - 1, 0)
    );
  };

  const item = gallery[current];

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#21152f] px-5 py-10 text-white">

      {/* Cinematic background */}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#75436e_0%,_#30203e_55%,_#160f23_100%)]" />

      {/* Floating sakura */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }, (_, i) => (
          <motion.span
            key={i}
            className="absolute text-pink-200/40"
            style={{
              left: `${(i * 37 + 11) % 100}%`,
              top: `${(i * 53 + 7) % 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 30, -20, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 5 + (i % 4),
              repeat: Infinity,
              delay: i * 0.2,
            }}
          >
            🌸
          </motion.span>
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-md">

        {/* Header */}

        <header className="mb-8 text-center">

          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Sparkles
              size={35}
              className="mx-auto mb-5 text-pink-200"
            />
          </motion.div>

          <p className="mb-3 text-xs tracking-[0.4em] text-pink-200">
            CHAPTER 07 · OUR LITTLE WORLD
          </p>

          <h1 className="font-serif text-4xl">
            A World of Us
          </h1>

          <p className="mt-3 text-sm text-pink-100/70">
            A few little scenes from my dream world. 🌸
          </p>

        </header>

        {/* Gallery */}

        <div className="relative">

          <AnimatePresence mode="wait">

            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.03, y: -15 }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) next();
                if (info.offset.x > 70) previous();
              }}
              className="overflow-hidden rounded-[30px] border border-pink-200/20 bg-white/5 shadow-[0_15px_60px_rgba(255,100,180,0.2)]"
            >

              {/* Image */}

              <div className="group relative h-[430px] overflow-hidden bg-[#39243f] sm:h-[480px]">

                <motion.img
                  src={item.image}
                  alt={item.title}
                  draggable={false}
                  initial={{ scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 7, ease: "linear" }}
                  className="h-full w-full object-cover"
                />

                {/* Cinematic overlay */}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#21152f] via-transparent to-black/10" />

                {/* Fullscreen button */}

                <button
                  onClick={() => setFullscreen(true)}
                  aria-label="View image fullscreen"
                  className="absolute right-4 top-4 rounded-full border border-white/30 bg-black/30 p-3 backdrop-blur-md transition hover:bg-black/60"
                >
                  <Maximize2 size={18} />
                </button>

                {/* Image number */}

                <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs backdrop-blur-md">
                  {current + 1} / {gallery.length}
                </div>

                {/* Emoji */}

                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-5 left-5 text-5xl"
                >
                  {item.emoji}
                </motion.div>

              </div>

              {/* Caption */}

              <div className="p-6 text-center">

                <motion.h2
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="font-serif text-3xl text-pink-200"
                >
                  {item.title}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mt-4 text-sm leading-7 text-pink-100/70"
                >
                  {item.description}
                </motion.p>

              </div>

            </motion.div>

          </AnimatePresence>

        </div>

        {/* Navigation */}

        <div className="mt-7 flex items-center justify-between">

          <button
            onClick={previous}
            disabled={current === 0}
            aria-label="Previous image"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-pink-200/20 bg-white/5 transition hover:bg-pink-400/20 disabled:opacity-30"
          >
            <ChevronLeft />
          </button>

          <div className="flex gap-2">

            {gallery.map((_, index) => (
              <button
                key={index}
                aria-label={`Go to image ${index + 1}`}
                onClick={() => setCurrent(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  current === index
                    ? "w-8 bg-pink-300"
                    : "w-2 bg-white/30"
                }`}
              />
            ))}

          </div>

          <button
            onClick={next}
            disabled={current === gallery.length - 1}
            aria-label="Next image"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-pink-200/20 bg-white/5 transition hover:bg-pink-400/20 disabled:opacity-30"
          >
            <ChevronRight />
          </button>

        </div>

        {/* Progress */}

        <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-pink-300 to-rose-400"
            animate={{
              width: `${((current + 1) / gallery.length) * 100}%`,
            }}
            transition={{ duration: 0.4 }}
          />
        </div>

        <p className="mt-5 text-center text-xs tracking-widest text-pink-100/40">
          SWIPE TO EXPLORE OUR LITTLE WORLD ❤️
        </p>

        {/* Final button */}

        <button
          onClick={onNext}
          className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-4 font-semibold shadow-[0_0_30px_rgba(255,100,180,0.2)] transition hover:scale-[1.02] active:scale-95"
        >
          <Heart size={18} fill="white" />
          ONE LAST SURPRISE
        </button>

      </div>

      {/* Fullscreen image viewer */}

      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-4"
            onClick={() => setFullscreen(false)}
          >

            <button
              onClick={() => setFullscreen(false)}
              aria-label="Close fullscreen"
              className="absolute right-5 top-5 z-20 rounded-full bg-white/10 p-3 text-white"
            >
              <X size={24} />
            </button>

            <motion.img
              key={item.image}
              src={item.image}
              alt={item.title}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-h-[85vh] max-w-full rounded-xl object-contain"
              onClick={(event) => event.stopPropagation()}
            />

            <p className="absolute bottom-6 text-center font-serif text-xl text-pink-200">
              {item.title} 🌸
            </p>

          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}