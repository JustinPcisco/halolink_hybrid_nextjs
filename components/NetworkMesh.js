"use client";

import { motion } from "framer-motion";

export default function NetworkMesh() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">

      {/* STATIC GRID (always visible, no fading) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,204,51,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,204,51,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          opacity: 0.5,   // ensure clean visibility
        }}
      />

      {/* GLOW NODES (always visible, slow breathing) */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.08, 0.2, 0.08] }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute rounded-full bg-goldSoft"
          style={{
            width: "10px",
            height: "10px",
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            filter: "blur(4px)",
          }}
        />
      ))}

      {/* GOLDEN SHIMMER SWEEP ACROSS GRID LINES */}
      <motion.div
        initial={{ x: "-100%", opacity: 0.25 }}
        animate={{ x: "250%", opacity: [0.25, 0.4, 0.25] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatDelay: 5,
          ease: "easeInOut",
        }}
        className="absolute inset-y-0 w-1/3"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,204,51,0.25) 40%, rgba(255,204,51,0.45) 50%, transparent 100%)",
          filter: "blur(10px)",
        }}
      />

    </div>
  );
}
