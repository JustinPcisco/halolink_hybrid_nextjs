"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import WaveRipple from "@/components/WaveRipple";
import NetworkMesh from "@/components/NetworkMesh";

export default function CoverageHeatmap({ className = "" }) {

  // CENTRALIZED AP COORDINATES
  const aps = [
    {
      top: "42%",
      left: "58%",
      size: 300,
      rippleSize: 260,
    },
    {
      top: "30%",
      left: "42%",
      size: 260,
      rippleSize: 240,
    },
        {
      top: "70%",
      left: "45%",
      size: 260,
      rippleSize: 240,
    }
  ];

  return (
    <div
      className={
        "relative w-full h-[420px] overflow-visible pointer-events-none " +
        className
      }
    >

      {/* BACKGROUND MESH */}
      <NetworkMesh />

      {/* FLOORPLAN */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 z-10"
      >
        <Image
          src="/floorplan.png"
          alt="Floorplan"
          fill
          className="object-contain"
          priority
        />
      </motion.div>

      {/* AP GROUP */}
      {aps.map((ap, i) => (
  <div
    key={i}
    className="absolute z-20"
    style={{
      top: ap.top,
      left: ap.left,
      transform: "translate(-50%, -50%)", // THIS sets the anchor
      width: "0px",
      height: "0px",
    }}
  >

    {/* AP ICON */}
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
      className="absolute z-30"
      style={{
        top: "-20px",   // center icon without double transforms
        left: "-20px",
      }}
    >
      <Image
        src="/ap-icon.png"
        width={40}
        height={40}
        alt="AP"
      />
    </motion.div>

    {/* RIPPLE WAVES */}
    <WaveRipple
      top="0%"
      left="0%"
      size={ap.rippleSize}
      delay={0.2 + i * 0.2}
    />

    {/* INNER GLOW */}
    <motion.div
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{
        opacity: [0.4, 0.55, 0.4],
        scale: [1, 1.15, 1],
      }}
      transition={{
        duration: 3.5,
        delay: 0.6 + i * 0.1,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute rounded-full z-10"
      style={{
        width: ap.size + "px",
        height: ap.size + "px",
        top: -(ap.size / 2) + "px",
        left: -(ap.size / 2) + "px",
        background:
          "radial-gradient(circle, rgba(51,255,160,0.40) 0%, rgba(51,255,160,0.18) 60%, transparent 100%)",
        filter: "blur(28px)",
      }}
    />

    {/* OUTER GLOW */}
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: [0.15, 0.28, 0.15],
        scale: [1.15, 1.3, 1.15],
      }}
      transition={{
        duration: 4.5,
        delay: 1 + i * 0.15,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute rounded-full z-10"
      style={{
        width: ap.size * 1.3 + "px",
        height: ap.size * 1.3 + "px",
        top: -(ap.size * 1.3) / 2 + "px",
        left: -(ap.size * 1.3) / 2 + "px",
        background:
          "radial-gradient(circle, rgba(51,255,160,0.15) 0%, rgba(51,255,160,0.08) 55%, transparent 100%)",
        filter: "blur(60px)",
      }}
    />

  </div>
))}

    </div>
  );
}
