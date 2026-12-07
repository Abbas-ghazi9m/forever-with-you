"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch (error) {
        console.error("Music playback failed:", error);
      }
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;

    audioRef.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/romantic.mp3"
        loop
        preload="auto"
      />

      <div className="fixed bottom-5 right-5 z-[100] flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleMute}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-purple-950/80 text-xl text-white shadow-lg backdrop-blur-lg"
        >
          {muted ? "🔇" : "🔊"}
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleMusic}
          className="flex h-12 items-center gap-2 rounded-full border border-pink-200/30 bg-pink-500/90 px-4 text-sm font-medium text-white shadow-lg backdrop-blur-lg"
        >
          <span>{playing ? "⏸" : "♫"}</span>
          <span>{playing ? "Pause Music" : "Play Music"}</span>
        </motion.button>
      </div>
    </>
  );
}