"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Lock, Unlock } from "lucide-react";

export default function UnlockPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleUnlock(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/unlock", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Incorrect password. Try again ❤️");
        setLoading(false);
        return;
      }

      window.location.href = "/";
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#21152F] px-5 text-center text-white">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#70405f55,transparent_65%)]" />

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-pink-200/20 bg-white/5 p-8 shadow-2xl backdrop-blur-xl sm:p-10"
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-6 flex justify-center"
        >
          <div className="rounded-full bg-pink-400/15 p-5">
            <Heart size={42} className="fill-pink-400 text-pink-400" />
          </div>
        </motion.div>

        <p className="mb-3 text-sm tracking-[0.35em] text-pink-200">
          A LITTLE SURPRISE
        </p>

        <h1 className="mb-3 text-4xl font-bold">
          Hey, Chubby 🌸
        </h1>

        <p className="mb-8 text-sm leading-7 text-pink-100/75">
          Someone has created something special for you.
          But first, you need the secret key to enter.
        </p>

        <form onSubmit={handleUnlock}>
          <div className="mb-4 flex items-center gap-3 rounded-2xl border border-pink-200/20 bg-black/20 px-4 py-4">
            <Lock size={19} className="shrink-0 text-pink-300" />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter our secret password"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40"
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <p className="mb-4 text-sm text-rose-300">
              {error}
            </p>
          )}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-500 py-4 font-semibold text-white shadow-lg shadow-pink-500/20 disabled:opacity-60"
          >
            <Unlock size={18} />
            {loading ? "Opening your surprise..." : "Unlock My Surprise"}
          </motion.button>
        </form>

        <p className="mt-8 text-xs text-pink-100/40">
          Made with endless love ❤️
        </p>
      </motion.div>
    </main>
  );
}