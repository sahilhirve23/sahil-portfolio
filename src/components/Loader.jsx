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
  const roadmapProgress = useTransform(count, [0, 100], ["0%", "67%"]);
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

    const counterControls = animate(count, 100, {
      duration: ANALYTICAL_LOAD_DURATION,
      ease: "easeInOut",
    });

    return () => {
      clearInterval(messageInterval);
      counterControls.stop();
    };
  }, [stage, count]);

  return (
    <motion.div
      className="loader-container fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden text-white"
      style={{ backgroundColor: "rgb(251 146 60)" }}
    >
      <motion.div
        className="absolute inset-0 flex items-center justify-center bg-black"
        initial={{ clipPath: "circle(0% at 50% 50%)" }}
        animate={{
          clipPath:
            stage === "orange"
              ? "circle(0% at 50% 50%)"
              : `circle(${circleRadius}px at 50% 50%)`,
        }}
        transition={{
          duration: BLACK_CIRCLE_REVEAL_DURATION,
          ease: "easeOut",
          delay: INITIAL_ORANGE_DURATION,
        }}
      >
        <AnimatePresence>
          {stage === "analytical" && (
            <motion.div
              className="flex w-full max-w-xl flex-col items-center gap-5 px-6 sm:px-8"
              initial={{ opacity: 0, y: -20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { delay: BLACK_CIRCLE_REVEAL_DURATION },
              }}
              exit={{
                opacity: 0,
                y: 20,
                transition: { duration: ANALYTICAL_FADE_OUT_DURATION },
              }}
            >
              {/* Analytics signal */}
              <div className="flex items-end">
                <motion.h1 className="font-mono text-7xl font-bold text-orange-500 md:text-8xl">
                  {roundedCounter}
                </motion.h1>
                <span className="mb-2 font-mono text-3xl text-gray-400 md:text-4xl">
                  %
                </span>
              </div>

              <motion.svg
                width="220"
                height="44"
                viewBox="0 0 220 44"
                className="overflow-visible"
                aria-label="Animated analytics trend line"
              >
                <motion.path
                  d="M 0 34 L 36 25 L 72 31 L 108 12 L 145 22 L 181 7 L 220 3"
                  fill="transparent"
                  stroke="rgb(234 88 12)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    pathLength: {
                      duration: ANALYTICAL_LOAD_DURATION * 0.7,
                      ease: "easeInOut",
                    },
                    opacity: { duration: 0.5 },
                  }}
                />
              </motion.svg>

              {/* Product management roadmap */}
              <div className="w-full max-w-md pt-1">
                <div className="mb-3 flex items-center justify-between text-[10px] font-semibold tracking-[0.24em] text-gray-500">
                  <span>PRODUCT WORKFLOW</span>
                  <span>IDEA → IMPACT</span>
                </div>
                <div className="relative grid grid-cols-3 gap-2">
                  <div className="absolute left-[16.5%] right-[16.5%] top-[9px] h-px bg-white/15" />
                  <motion.div
                    className="absolute left-[16.5%] top-[9px] h-px origin-left bg-orange-500"
                    style={{ width: roadmapProgress }}
                  />
                  {productStages.map((item, index) => (
                    <motion.div
                      key={item}
                      className="relative flex flex-col items-center gap-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + index * 0.18, duration: 0.35 }}
                    >
                      <motion.span
                        className="z-10 h-[19px] w-[19px] rounded-full border-2 border-orange-500 bg-black"
                        animate={{
                          backgroundColor:
                            index === 0
                              ? "rgb(249 115 22)"
                              : ["rgb(0 0 0)", "rgb(249 115 22)", "rgb(0 0 0)"],
                          scale: index === 1 ? [1, 1.18, 1] : 1,
                        }}
                        transition={{
                          duration: 1.3,
                          repeat: index === 0 ? 0 : Infinity,
                          delay: index * 0.25,
                        }}
                      />
                      <span className="text-[9px] font-medium tracking-[0.16em] text-gray-400 sm:text-[10px]">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Cycling status */}
              <div className="h-6 w-72 text-center font-mono text-xs text-gray-400 sm:w-80 sm:text-sm">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentMessageIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {statusMessages[currentMessageIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {(stage === "nameIntro" || stage === "nameFlicker") && (
          <motion.h1
            className="absolute inset-0 z-50 flex items-center justify-center text-6xl font-extrabold tracking-tighter text-transparent md:text-8xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={
              stage === "nameIntro"
                ? { opacity: 1, scale: 1 }
                : {
                    opacity: [1, 0.4, 1, 0.2, 1, 0],
                    textShadow: [
                      "0px 0px 0px rgb(251 146 60)",
                      "0px 0px 10px rgb(251 146 60)",
                      "0px 0px 0px rgb(251 146 60)",
                      "0px 0px 30px rgb(251 146 60)",
                      "0px 0px 50px rgb(251 146 60)",
                      "0px 0px 0px rgb(251 146 60)",
                    ],
                  }
            }
            transition={{
              duration:
                stage === "nameIntro" ? 0.8 : SAHIL_HIRVE_FLICKER_DURATION,
              ease: "easeInOut",
              times:
                stage === "nameFlicker"
                  ? [0, 0.1, 0.2, 0.3, 0.6, 1]
                  : undefined,
            }}
            style={{
              WebkitTextStroke: "2px rgb(251 146 60)",
              fontFamily: "monospace",
            }}
          >
            SAHIL HIRVE
          </motion.h1>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
