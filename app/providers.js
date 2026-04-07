"use client";

import { AnimatePresence, motion } from "framer-motion";

export default function Providers({ children }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={typeof window === "undefined" ? "static" : window.location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.35 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
