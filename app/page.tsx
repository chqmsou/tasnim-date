"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Intro from "@/components/Intro";
import ProposalCard from "@/components/ProposalCard";
import SuccessScreen from "@/components/SuccessScreen";
import DatePlanner, { StepIndicator } from "@/components/DatePlanner";
import PlaceSelector from "@/components/PlaceSelector";
import FoodSelector from "@/components/FoodSelector";
import VibeSelector from "@/components/VibeSelector";
import FinalConfirmation, {
  DateConfirmedScreen,
} from "@/components/FinalConfirmation";
import FloatingHearts from "@/components/FloatingHearts";
import Confetti, { fireCelebration } from "@/components/Confetti";
import MusicButton from "@/components/MusicButton";
import { GIRL_NAME } from "@/lib/data";

type Stage = "intro" | "proposal" | "success" | "planning" | "confirmed";

export default function Home() {
  const [stage, setStage] = useState<Stage>("intro");
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const [selectedPlace, setSelectedPlace] = useState<string | null>(null);
  const [selectedFoods, setSelectedFoods] = useState<string[]>([]);
  const [selectedVibe, setSelectedVibe] = useState<string | null>(null);

  const planningRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);

  const handleYes = useCallback(() => {
    setConfettiTrigger((t) => t + 1);
    setStage("success");
  }, []);

  const handleContinue = useCallback(() => {
    setStage("planning");
    requestAnimationFrame(() => {
      planningRef.current?.scrollIntoView({ behavior: "smooth" });
    });
  }, []);

  const toggleFood = useCallback((id: string) => {
    setSelectedFoods((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }, []);

  const handleConfirm = useCallback(() => {
    fireCelebration();
    setStage("confirmed");
  }, []);

  const currentStep = selectedPlace ? (selectedFoods.length > 0 ? (selectedVibe ? 3 : 2) : 1) : 1;

  return (
    <main className="relative min-h-screen">
      <FloatingHearts />
      <Confetti trigger={confettiTrigger} />
      {stage !== "confirmed" && <MusicButton />}

      <AnimatePresence mode="wait">
        {stage === "intro" && (
          <motion.div
            key="intro"
            exit={{ opacity: 0 }}
            className="relative z-10 flex min-h-screen items-center justify-center"
          >
            <Intro onDone={() => setStage("proposal")} />
          </motion.div>
        )}

        {stage === "proposal" && (
          <motion.div
            key="proposal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10"
          >
            <ProposalCard onYes={handleYes} />
          </motion.div>
        )}

        {stage === "success" && (
          <motion.div key="success" className="relative z-10">
            <SuccessScreen onContinue={handleContinue} />
          </motion.div>
        )}

        {(stage === "planning" || stage === "confirmed") && (
          <motion.div
            key="planning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10"
          >
            {stage === "planning" && (
              <StepIndicator step={currentStep} total={3} />
            )}

            <div ref={planningRef}>
              <DatePlanner />
            </div>

            {stage === "planning" && (
              <>
                <PlaceSelector selected={selectedPlace} onSelect={setSelectedPlace} />
                <FoodSelector selected={selectedFoods} onToggle={toggleFood} />
                <VibeSelector selected={selectedVibe} onSelect={setSelectedVibe} />

                <div ref={finalRef}>
                  <FinalConfirmation
                    selectedPlace={selectedPlace}
                    selectedFoods={selectedFoods}
                    selectedVibe={selectedVibe}
                    onConfirm={handleConfirm}
                  />
                </div>

                <footer className="pb-10 text-center text-xs text-charcoal-soft/70">
                  Made with 💗 for {GIRL_NAME}
                </footer>
              </>
            )}

            {stage === "confirmed" && <DateConfirmedScreen />}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
