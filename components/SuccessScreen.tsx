"use client";

import { motion } from "framer-motion";
import { GIRL_NAME } from "@/lib/data";

export default function SuccessScreen({ onContinue }: { onContinue: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.1 }}
        className="glass-card w-full max-w-md rounded-[2rem] px-8 py-12 sm:px-12 sm:py-16"
      >
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="font-display text-shimmer text-5xl font-semibold sm:text-6xl"
        >
          YAAAAY! 💗🥹
        </motion.p>

        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="mt-5 font-display text-2xl italic text-burgundy sm:text-3xl"
        >
          {GIRL_NAME} said YES!
        </motion.p>

        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-3 text-sm text-charcoal-soft sm:text-base"
        >
          I knew you would 😌❤️
        </motion.p>

        <motion.button
          type="button"
          onClick={onContinue}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="mt-9 rounded-full bg-gradient-to-r from-pink-primary to-rose-deep px-8 py-3.5 text-sm font-semibold text-white-warm shadow-[0_12px_30px_-8px_rgba(177,79,104,0.6)] sm:text-base"
        >
          Let&apos;s plan our date →
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
