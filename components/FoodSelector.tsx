"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { FOODS } from "@/lib/data";

interface Props {
  selected: string[];
  onToggle: (id: string) => void;
}

export default function FoodSelector({ selected, onToggle }: Props) {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:py-20">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="text-center font-display text-3xl font-semibold text-burgundy sm:text-4xl"
      >
        What are we eating? 🍽️
      </motion.h2>
      <p className="mt-2 text-center text-sm text-charcoal-soft">
        Pick as many as you like.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {FOODS.map((food, i) => {
          const isSelected = selected.includes(food.id);
          return (
            <motion.button
              key={food.id}
              type="button"
              onClick={() => onToggle(food.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              aria-pressed={isSelected}
              className={`glass-card relative flex flex-col items-center gap-2 rounded-2xl px-4 py-6 transition-shadow ${
                isSelected
                  ? "border-2 border-pink-primary shadow-[0_0_0_4px_rgba(229,126,151,0.18)]"
                  : "border-2 border-transparent"
              }`}
            >
              <span className="text-3xl">{food.icon}</span>
              <span className="font-display text-lg font-medium text-burgundy">
                {food.title}
              </span>

              {isSelected && (
                <motion.span
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-pink-primary text-white-warm shadow-md"
                >
                  <Check size={15} strokeWidth={3} />
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
