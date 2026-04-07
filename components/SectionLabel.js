"use client";

import { motion } from "framer-motion";

export default function SectionLabel({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay }}
      className="flex items-center gap-3 mb-6"
    >
      <span className="h-px w-8 bg-gold/40" />
      <span className="text-gold/60 text-[11px] font-medium tracking-[0.2em] uppercase">
        {children}
      </span>
    </motion.div>
  );
}
