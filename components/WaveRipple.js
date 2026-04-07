"use client";

import { motion } from "framer-motion";

export default function WaveRipple({ top, left, size = 220, delay = 0 }) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        top,
        left,
        width: size + "px",
        height: size + "px",
        transform: "translate(-50%, -50%)",
      }}
    >
      {/* Ripple ring 1 */}
      <motion.div
        initial={{ opacity: 0.35, scale: 0.2 }}
        animate={{ opacity: 0, scale: 1.6 }}
        transition={{
          duration: 3,
          delay,
          repeat: Infinity,
          ease: "easeOut",
        }}
        className="absolute inset-0 rounded-full border border-gold/25"
        style={{
          boxShadow: "0 0 12px rgba(255,204,51,0.3)",
        }}
      />

      {/* Ripple ring 2 (offset for nice layering) */}
      <motion.div
        initial={{ opacity: 0.30, scale: 0.25 }}
        animate={{ opacity: 0, scale: 1.6 }}
        transition={{
          duration: 3,
          delay: delay + 1,
          repeat: Infinity,
          ease: "easeOut",
        }}
        className="absolute inset-0 rounded-full border border-gold/15"
        style={{
          boxShadow: "0 0 10px rgba(255,204,51,0.25)",
        }}
      />
    </div>
  );
}
