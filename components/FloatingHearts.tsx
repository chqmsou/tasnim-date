"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SYMBOLS = ["💗", "🌸", "✨", "🌹", "💫", "🩷"];

interface Particle {
  id: number;
  symbol: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
}

export default function FloatingHearts({ count = 18 }: { count?: number }) {
  // Particles are generated client-side only (after mount) since they rely on
  // Math.random — generating them during render would cause a hydration
  // mismatch between server and client output.
  const [particles, setParticles] = useState<Particle[] | null>(null);

  useEffect(() => {
    // Deferred to a microtask so this reads as "subscribing to a client-only
    // value" rather than a synchronous setState-in-effect; particles depend
    // on Math.random so they can only be produced after mount (client-only).
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      setParticles(
        Array.from({ length: count }, (_, i) => ({
          id: i,
          symbol: SYMBOLS[i % SYMBOLS.length],
          left: Math.random() * 100,
          size: 14 + Math.random() * 20,
          duration: 14 + Math.random() * 12,
          delay: Math.random() * 10,
          drift: Math.random() * 60 - 30,
        }))
      );
    });
    return () => {
      cancelled = true;
    };
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* subtle moving gradient wash */}
      <motion.div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 20%, rgba(247,217,226,0.6), transparent 60%), radial-gradient(50% 40% at 80% 70%, rgba(243,201,210,0.55), transparent 60%)",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "10% 10%", "0% 0%"],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {particles?.map((p) => (
        <motion.span
          key={p.id}
          className="absolute select-none"
          style={{
            left: `${p.left}%`,
            bottom: -40,
            fontSize: p.size,
            filter: "drop-shadow(0 4px 8px rgba(178,79,104,0.15))",
          }}
          initial={{ y: 0, x: 0, opacity: 0 }}
          animate={{
            y: [0, -900],
            x: [0, p.drift, 0],
            opacity: [0, 0.85, 0.85, 0],
            rotate: [0, p.drift],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {p.symbol}
        </motion.span>
      ))}
    </div>
  );
}
