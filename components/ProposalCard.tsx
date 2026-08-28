"use client";

import { motion } from "framer-motion";
import EscapingNoButton from "./EscapingNoButton";
import { GIRL_NAME } from "@/lib/data";

export default function ProposalCard({ onYes }: { onYes: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="glass-card relative mx-auto w-full max-w-md rounded-[2rem] px-7 py-10 text-center sm:px-10 sm:py-14"
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="font-display text-2xl italic text-rose-deep sm:text-3xl"
      >
        🌸 {GIRL_NAME}... 🌸
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-4 font-display text-4xl font-semibold leading-tight text-burgundy sm:text-5xl"
      >
        Will you go on a<br /> date with me? 💗
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mx-auto mt-5 max-w-xs text-sm text-charcoal-soft sm:text-base"
      >
        I have a little surprise planned for you...
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.6 }}
        className="relative mt-10 flex flex-wrap items-center justify-center gap-5"
      >
        <motion.button
          type="button"
          onClick={onYes}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="rounded-full bg-gradient-to-r from-pink-primary to-rose-deep px-10 py-3.5 text-base font-semibold text-white-warm shadow-[0_12px_30px_-8px_rgba(177,79,104,0.6)] transition-shadow hover:shadow-[0_16px_36px_-8px_rgba(177,79,104,0.75)]"
        >
          YES 💗
        </motion.button>

        <EscapingNoButton />
      </motion.div>
    </motion.div>
  );
}
