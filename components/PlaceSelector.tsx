"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { PLACES } from "@/lib/data";

interface Props {
  selected: string | null;
  onSelect: (id: string) => void;
}

export default function PlaceSelector({ selected, onSelect }: Props) {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:py-20">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="text-center font-display text-3xl font-semibold text-burgundy sm:text-4xl"
      >
        Where should we go? 📍
      </motion.h2>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {PLACES.map((place, i) => {
          const isSelected = selected === place.id;
          return (
            <motion.button
              key={place.id}
              type="button"
              onClick={() => onSelect(place.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              aria-pressed={isSelected}
              className={`glass-card relative flex items-start gap-4 rounded-2xl p-5 text-left transition-colors ${
                isSelected
                  ? "border-2 border-pink-primary bg-blush/60"
                  : "border-2 border-transparent"
              }`}
            >
              <span className="text-3xl">{place.icon}</span>
              <span>
                <span className="block font-display text-xl font-semibold text-burgundy">
                  {place.title}
                </span>
                <span className="mt-1 block text-sm text-charcoal-soft">
                  {place.description}
                </span>
              </span>

              {isSelected && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-pink-primary text-white-warm"
                >
                  <Heart size={14} fill="currentColor" />
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
