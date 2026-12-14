import React from "react";
import { motion } from "framer-motion";

// Sub-section heading shared by Research & Projects and Achievements &
// Certifications: icon + kicker + title, a hint on the right, and a rule
// underneath that draws itself in on scroll.
const EASE = [0.22, 1, 0.36, 1];
const VIEW = { once: true, margin: "-80px" };

export default function SubHeading({ icon: Icon, kicker, title, hint }) {
  return (
    <div className="mb-3">
      <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEW}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex items-center gap-3"
        >
          <Icon className="h-5 w-5 text-orange-400" />
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gray-500">
              {kicker}
            </div>
            <h3 className="text-xl font-bold text-white md:text-2xl">{title}</h3>
          </div>
        </motion.div>
        {hint && (
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="max-w-sm text-xs text-gray-500"
          >
            {hint}
          </motion.p>
        )}
      </div>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEW}
        transition={{ duration: 1.1, ease: EASE }}
        className="mt-3 h-px origin-left bg-gradient-to-r from-orange-500/70 via-white/10 to-transparent"
      />
    </div>
  );
}
