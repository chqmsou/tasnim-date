"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, Music2 } from "lucide-react";

export default function MusicButton() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const audio = new Audio("/music/romantic.mp3");
    audio.loop = true;
    audio.volume = 0.4;
    audio.addEventListener("error", () => setAvailable(false));
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || !available) return;
    try {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        await audio.play();
        setPlaying(true);
      }
    } catch {
      // Autoplay / missing file: fail gracefully, stay disabled-looking.
      setAvailable(false);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileTap={{ scale: 0.9 }}
      aria-label={playing ? "Pause music" : "Play music"}
      aria-pressed={playing}
      className="fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-rose-light/70 bg-white-warm/80 text-rose-deep shadow-md backdrop-blur-sm transition-opacity hover:opacity-90 sm:right-6 sm:top-6"
      title={available ? "Toggle background music" : "Music not added yet"}
    >
      {playing ? (
        <Music2 size={18} className="animate-pulse" />
      ) : (
        <Music size={18} />
      )}
    </motion.button>
  );
}
