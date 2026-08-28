"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GIRL_NAME } from "@/lib/data";

const LINES = [`Hey ${GIRL_NAME}... 👀`, "I have something to ask you..."];

export default function Intro({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= LINES.length) {
      const t = setTimeout(onDone, 900);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), 1400);
    return () => clearTimeout(t);
  }, [step, onDone]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 text-center">
      <AnimatePresence mode="wait">
        {step < LINES.length && (
          <motion.p
            key={step}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-display text-3xl italic text-burgundy sm:text-4xl"
          >
            {LINES[step]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
