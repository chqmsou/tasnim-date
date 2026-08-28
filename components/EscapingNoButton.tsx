"use client";

import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NO_BUTTON_MESSAGES } from "@/lib/data";

const BUTTON_W = 132;
const BUTTON_H = 56;
const SAFE_MARGIN = 16;
const PROXIMITY_RADIUS = 110;

interface Offset {
  x: number;
  y: number;
}

export default function EscapingNoButton() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const [message, setMessage] = useState<string | null>(null);
  const lastMoveRef = useRef<number>(0);
  const messageTimeoutRef = useRef<number | undefined>(undefined);

  const pickRandomMessage = useCallback(() => {
    const msg =
      NO_BUTTON_MESSAGES[Math.floor(Math.random() * NO_BUTTON_MESSAGES.length)];
    setMessage(msg);
    window.clearTimeout(messageTimeoutRef.current);
    messageTimeoutRef.current = window.setTimeout(() => setMessage(null), 1400);
  }, []);

  const escape = useCallback(() => {
    const now = Date.now();
    if (now - lastMoveRef.current < 120) return; // throttle
    lastMoveRef.current = now;

    const parent = containerRef.current?.parentElement;
    if (!parent) return;
    const bounds = parent.getBoundingClientRect();

    const maxX = Math.max(0, bounds.width - BUTTON_W - SAFE_MARGIN * 2);
    const maxY = Math.max(0, bounds.height - BUTTON_H - SAFE_MARGIN * 2);

    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;

    setOffset({ x: newX, y: newY });
    pickRandomMessage();
  }, [pickRandomMessage]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "touch") return; // handled on tap instead
      const btn = containerRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      if (dist < PROXIMITY_RADIUS) {
        escape();
      }
    },
    [escape]
  );

  const handleInteractStart = useCallback(
    (e: React.SyntheticEvent) => {
      e.preventDefault();
      escape();
    },
    [escape]
  );

  return (
    <div
      className="relative inline-block"
      onPointerMove={handlePointerMove}
    >
      <motion.div
        ref={containerRef}
        className="inline-block"
        animate={{ x: offset.x, y: offset.y }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
      >
        <button
          type="button"
          aria-label="No"
          tabIndex={-1}
          onPointerDown={handleInteractStart}
          onClick={handleInteractStart}
          className="select-none rounded-full border border-rose-light bg-white-warm/70 px-8 py-3.5 text-base font-medium text-charcoal-soft shadow-sm transition-colors"
          style={{ width: BUTTON_W, height: BUTTON_H }}
        >
          NO 😭
        </button>
      </motion.div>

      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: -8, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px)`,
            }}
            className="pointer-events-none absolute left-1/2 top-full z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-burgundy px-4 py-1.5 text-xs font-medium text-white-warm shadow-lg"
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
