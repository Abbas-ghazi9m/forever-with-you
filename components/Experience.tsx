"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import OpeningScreen from "./OpeningScreen";
import JourneyScreen from "./JourneyScreen";
import ReasonsScreen from "./ReasonsScreen";
import CatchHeartsGame from "./CatchHeartsGame";
import LoveMemoryGame from "./LoveMemoryGame";
import LoveQuiz from "./LoveQuiz";
import LoveLetter from "./LoveLetter";
import AnimeGallery from "./AnimeGallery";
import ProposalScreen from "./ProposalScreen";
import CelebrationScreen from "./CelebrationScreen";
import BackgroundMusic from "./BackgroundMusic";

export default function Experience() {
  const [page, setPage] = useState(0);

  return (
    <>
      <BackgroundMusic />
    <AnimatePresence mode="wait">
      <motion.div
        key={page}
        initial={{ opacity: 0, scale: 0.97, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, scale: 1.03, filter: "blur(10px)" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      >
        {page === 0 && (
          <OpeningScreen onEnter={() => setPage(1)} />
        )}

        {page === 1 && (
          <JourneyScreen onNext={() => setPage(2)} />
        )}

        {page === 2 && (
  <ReasonsScreen onNext={() => setPage(3)} />
)}

{page === 3 && (
  <CatchHeartsGame onNext={() => setPage(4)} />
)}

{page === 4 && (
  <LoveMemoryGame onNext={() => setPage(5)} />
)}

{page === 5 && (
  <LoveQuiz onNext={() => setPage(6)} />
)}
{page === 6 && (
  <LoveLetter onNext={() => setPage(7)} />
)}

{page === 7 && (
  <AnimeGallery onNext={() => setPage(8)} />
)}
{page === 8 && (
  <ProposalScreen onYes={() => setPage(9)} />
)}

{page === 9 && (
  <CelebrationScreen />
)}
      </motion.div>
    </AnimatePresence>
    </>
  );
}