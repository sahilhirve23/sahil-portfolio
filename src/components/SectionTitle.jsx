import React from "react";
import { motion } from "framer-motion";

// Section heading in the same style as "Achievements & Certifications":
// centred, uppercase, the two words turn orange on hover, an orange bar beneath.
// Usage: <SectionTitle left="Education" right="Experience" subtitle="..." />
export default function SectionTitle({ left, right, subtitle }) {
  const word = {
    initial: { color: "#ffffff" },
    hover: { color: "#f97316" },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 flex flex-col items-center text-center md:mb-12"
    >
      <motion.h2
        initial="initial"
        whileHover="hover"
        variants={{ hover: { scale: 1.05, transition: { duration: 0.3 } } }}
        className="mb-2 flex cursor-default flex-col text-3xl font-bold uppercase tracking-tight text-white md:block md:text-5xl"
      >
        <motion.span className="inline-block" variants={word} transition={{ duration: 0.3 }}>
          {left}
        </motion.span>
        <span className="hidden md:inline">{" & "}</span>
        <span className="py-1 text-xl text-orange-500 md:hidden">&</span>
        <motion.span className="inline-block" variants={word} transition={{ duration: 0.3 }}>
          {right}
        </motion.span>
      </motion.h2>

      <div className="mt-2 flex justify-center md:mt-4">
        <div className="h-1 w-12 rounded-full bg-orange-500 md:w-16" />
      </div>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-400 md:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
