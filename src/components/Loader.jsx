import React, { useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  AnimatePresence,
} from "framer-motion";

function useWindowSize() {
  const [size, setSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const handleResize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return size;
}

const statusMessages = [
  "Understanding user needs...",
  "Analyzing data signals...",
  "Prioritizing opportunities...",
  "Shaping the product roadmap...",
  "Turning insights into action...",
  "Preparing the experience...",
];

const INITIAL_ORANGE_DURATION = 0.5;
const BLACK_CIRCLE_REVEAL_DURATION = 0.8;
const ANALYTICAL_LOAD_DURATION = 3.5;
const ANALYTICAL_FADE_OUT_DURATION = 1.0;
const NAME_INTRO_PAUSE = 1.2;
const SAHIL_HIRVE_FLICKER_DURATION = 2.0;

const productStages = ["DISCOVER", "PRIORITIZE", "DELIVER"];

export default function Loader({ onComplete }) {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [stage, setStage] = useState("orange");
  const count = useMotionValue(0);
  const roundedCounter = useTransform(count, (latest) => Math.round(latest));
  const roadmapProgress = useTransform(count, [0, 100], ["0%", "100%"]);
  const windowSize = useWindowSize();
  const circleRadius = Math.sqrt(
    Math.pow(windowSize.width, 2) + Math.pow(windowSize.height, 2)
  );

  useEffect(() => {
    const analyticalTimer = setTimeout(
      () => setStage("analytical"),
      INITIAL_ORANGE_DURATION * 1000
    );
    const nameIntroTimer = setTimeout(
      () => setStage("nameIntro"),
      (INITIAL_ORANGE_DURATION + BLACK_CIRCLE_REVEAL_DURATION + ANALYTICAL_LOAD_DURATION) * 1000
    );
    const nameFlickerTimer = setTimeout(
      () => setStage("nameFlicker"),
      (INITIAL_ORANGE_DURATION + BLACK_CIRCLE_REVEAL_DURATION + ANALYTICAL_LOAD_DURATION + NAME_INTRO_PAUSE) * 1000
    );
    const completeTimer = setTimeout(
      () => onComplete?.(),
      (INITIAL_ORANGE_DURATION + BLACK_CIRCLE_REVEAL_DURATION + ANALYTICAL_LOAD_DURATION + NAME_INTRO_PAUSE + SAHIL_HIRVE_FLICKER_DURATION) * 1000
    );

    return () => {
      clearTimeout(analyticalTimer);
      clearTimeout(nameIntroTimer);
      clearTimeout(nameFlickerTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  useEffect(() => {
    if (stage !== "analytical") return undefined;

    const messageInterval = setInterval(() => {
      setCurrentMessageIndex((previous) => {
        if (previous === statusMessages.length - 1) {
          clearInterval(messageInterval);
          return previous;
        }
        return previous + 1;
      });
    }, (ANALYTICAL_LOAD_DURATION * 1000) / (statusMessages.length - 1));
