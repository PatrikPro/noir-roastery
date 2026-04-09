"use client";

import { motion } from "framer-motion";

export default function SteamEffect({ className = "" }: { className?: string }) {
  const wisps = [
    { delay: 0, x: 0, duration: 3.5 },
    { delay: 0.8, x: 6, duration: 4 },
    { delay: 1.6, x: -4, duration: 3.8 },
    { delay: 0.4, x: 3, duration: 4.2 },
  ];

  return (
    <div className={`absolute pointer-events-none ${className}`}>
      {wisps.map((wisp, i) => (
        <motion.div
          key={i}
          className="absolute bottom-0 left-1/2 w-8 h-20 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(215,208,200,0.25) 0%, transparent 70%)",
            filter: "blur(6px)",
            marginLeft: wisp.x,
          }}
          animate={{
            y: [0, -50, -100],
            opacity: [0, 0.5, 0],
            scaleX: [0.8, 1.3, 0.6],
          }}
          transition={{
            duration: wisp.duration,
            repeat: Infinity,
            delay: wisp.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
