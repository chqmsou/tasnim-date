"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

const PINK_PALETTE = ["#e57e97", "#d1637f", "#f3c9d2", "#d9b98a", "#b14f68"];

function heartShape() {
  return confetti.shapeFromText({ text: "💗", scalar: 2 });
}

function petalShape() {
  return confetti.shapeFromText({ text: "🌸", scalar: 2 });
}

export function fireCelebration() {
  const duration = 2600;
  const end = Date.now() + duration;

  const heart = heartShape();
  const petal = petalShape();

  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.7 },
      colors: PINK_PALETTE,
      shapes: [heart, petal],
      scalar: 1.4,
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.7 },
      colors: PINK_PALETTE,
      shapes: [heart, petal],
      scalar: 1.4,
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();

  confetti({
    particleCount: 90,
    spread: 100,
    origin: { y: 0.5 },
    colors: PINK_PALETTE,
    shapes: [heart, petal, "circle"],
    scalar: 1.1,
    startVelocity: 45,
  });
}

/**
 * Mounts and immediately fires a celebration burst once.
 */
export default function Confetti({ trigger }: { trigger: number }) {
  useEffect(() => {
    if (trigger > 0) {
      fireCelebration();
    }
  }, [trigger]);

  return null;
}
