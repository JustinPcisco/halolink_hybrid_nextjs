"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";

export default function Card({ title, children, className = "" }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [-8, 8]);
  const rotateY = useTransform(x, [-100, 100], [8, -8]);

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - rect.left - rect.width / 2);
        y.set(e.clientY - rect.top - rect.height / 2);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileHover={{
        scale: 1.015,
        boxShadow:
          "0 0 0 1px rgba(247,181,0,0.10), 0 12px 40px -8px rgba(247,181,0,0.08)",
      }}
      initial={{
        scale: 1,
        boxShadow:
          "0 0 0 1px rgba(255,255,255,0.04), 0 2px 8px rgba(0,0,0,0.3)",
      }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className={`relative halo-card rounded-2xl p-8 overflow-hidden group ${className}`}
    >
      {/* Spotlight gradient that follows hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/[0.06] via-transparent to-transparent opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
      />

      {/* Shimmer sweep */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-goldSoft/[0.04] to-transparent rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100"
        initial={{ x: "-120%" }}
        whileHover={{ x: ["120%"] }}
        transition={{
          x: { duration: 0.8, ease: "linear" },
        }}
      />

      <div className="relative z-10" style={{ transform: "translateZ(30px)" }}>
        <h3 className="text-lg font-semibold mb-2.5 text-zinc-100 tracking-tight">
          {title}
        </h3>
        <p className="text-zinc-500 text-sm leading-relaxed">{children}</p>
      </div>
    </motion.div>
  );
}
