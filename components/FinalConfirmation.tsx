"use client";

import { motion } from "framer-motion";
import { GIRL_NAME, PLACES, FOODS, VIBES } from "@/lib/data";

interface Props {
  selectedPlace: string | null;
  selectedFoods: string[];
  selectedVibe: string | null;
  onConfirm: () => void;
}

export default function FinalConfirmation({
  selectedPlace,
  selectedFoods,
  selectedVibe,
  onConfirm,
}: Props) {
  const place = PLACES.find((p) => p.id === selectedPlace);
  const foods = FOODS.filter((f) => selectedFoods.includes(f.id));
  const vibe = VIBES.find((v) => v.id === selectedVibe);

  const canConfirm = Boolean(place && foods.length > 0 && vibe);

  return (
    <section className="mx-auto w-full max-w-lg px-4 py-16 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="glass-card rounded-[2rem] px-7 py-10 text-center sm:px-10 sm:py-12"
      >
        <h2 className="font-display text-3xl font-semibold text-burgundy sm:text-4xl">
          So... it&apos;s a date? 🌹
        </h2>

        <div className="mx-auto mt-8 flex max-w-xs flex-col gap-3 text-left">
          <SummaryRow
            icon={place?.icon ?? "📍"}
            label={place?.title ?? "Pick a place above"}
            filled={Boolean(place)}
          />
          <SummaryRow
            icon={foods[0]?.icon ?? "🍽️"}
            label={
              foods.length > 0
                ? foods.map((f) => f.title).join(", ")
                : "Pick some food above"
            }
            filled={foods.length > 0}
          />
          <SummaryRow
            icon={vibe?.icon ?? "💗"}
            label={vibe?.title ?? "Pick a vibe above"}
            filled={Boolean(vibe)}
          />
        </div>

        <p className="mx-auto mt-8 max-w-xs text-sm text-charcoal-soft sm:text-base">
          I can&apos;t wait to spend that day with you, {GIRL_NAME}. ❤️
        </p>

        <motion.button
          type="button"
          onClick={onConfirm}
          disabled={!canConfirm}
          whileHover={canConfirm ? { scale: 1.05 } : {}}
          whileTap={canConfirm ? { scale: 0.96 } : {}}
          className="mt-8 rounded-full bg-gradient-to-r from-pink-primary to-rose-deep px-8 py-3.5 text-sm font-semibold text-white-warm shadow-[0_12px_30px_-8px_rgba(177,79,104,0.6)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40 sm:text-base"
        >
          CONFIRM OUR DATE 💗
        </motion.button>

        {!canConfirm && (
          <p className="mt-3 text-xs text-charcoal-soft/80">
            Choose a place, food & vibe to continue
          </p>
        )}
      </motion.div>
    </section>
  );
}

function SummaryRow({
  icon,
  label,
  filled,
}: {
  icon: string;
  label: string;
  filled: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${
        filled ? "bg-blush/60 text-burgundy" : "bg-white-warm/50 text-charcoal-soft"
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="font-medium">{label}</span>
    </div>
  );
}

export function DateConfirmedScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.1 }}
        className="glass-card w-full max-w-md rounded-[2rem] px-8 py-14 sm:px-12 sm:py-16"
      >
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="font-display text-shimmer text-5xl font-semibold sm:text-6xl"
        >
          IT&apos;S A DATE! 💗
        </motion.p>

        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 font-display text-2xl italic text-burgundy sm:text-3xl"
        >
          {GIRL_NAME} × You
        </motion.p>

        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.85 }}
          className="mt-3 text-sm text-charcoal-soft sm:text-base"
        >
          Can&apos;t wait ❤️
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
