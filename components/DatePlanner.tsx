"use client";

import { motion } from "framer-motion";
import { GIRL_NAME } from "@/lib/data";

const CARDS = [
  { icon: "📍", label: "WHERE", text: "Somewhere beautiful" },
  { icon: "🍝", label: "FOOD", text: "Something delicious" },
  { icon: "🌙", label: "VIBE", text: "Good music, good conversation & just us" },
  { icon: "🌹", label: "AFTER", text: "A little romantic walk" },
];

export default function DatePlanner() {
  return (
    <section id="date-plan" className="mx-auto w-full max-w-4xl px-4 py-16 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="font-display text-3xl font-semibold text-burgundy sm:text-4xl">
          Our Little Date 💗
        </h2>
        <p className="mt-3 text-sm text-charcoal-soft sm:text-base">
          Here is what I have in mind, {GIRL_NAME}...
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {CARDS.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6, rotate: i % 2 === 0 ? -0.5 : 0.5 }}
            className="glass-card rounded-2xl p-6"
          >
            <span className="text-3xl">{card.icon}</span>
            <p className="mt-3 text-xs font-semibold tracking-[0.2em] text-rose-deep">
              {card.label}
            </p>
            <p className="mt-1 font-display text-xl text-burgundy">{card.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function StepIndicator({ step, total }: { step: number; total: number }) {
  return (
    <div className="sticky top-4 z-40 mx-auto mb-2 flex w-fit items-center gap-2 rounded-full bg-white-warm/80 px-4 py-2 text-xs font-medium text-rose-deep shadow-md backdrop-blur-sm sm:top-6">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`h-1.5 rounded-full transition-all ${
            i + 1 === step ? "w-6 bg-pink-primary" : "w-1.5 bg-rose-light"
          }`}
        />
      ))}
      <span className="ml-1 whitespace-nowrap">
        Step {step} of {total}
      </span>
    </div>
  );
}
