"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import SteamEffect from "@/components/ui/SteamEffect";

const headingWords = ["Rituál", "tmavého", "pražení"];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.08]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.45, 0.75]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <motion.div className="absolute inset-0" style={{ y: imageY, scale: imageScale }}>
        <Image
          src="/images/hero-coffee.jpg"
          alt="Espresso s crema a kávovými zrny"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-espresso"
        style={{ opacity: overlayOpacity }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/60 via-transparent to-transparent" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(199,154,90,0.06)_0%,transparent_70%)]" />

      <SteamEffect className="top-1/3 left-[55%] w-32 h-40 opacity-40" />
      <SteamEffect className="top-1/4 left-[48%] w-24 h-32 opacity-30" />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-32 lg:py-0 w-full"
        style={{ y: contentY }}
      >
        <div className="max-w-2xl">
          <motion.p
            className="text-crema/70 text-xs sm:text-sm tracking-[0.35em] uppercase font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Specialty Dark Roastery · Praha
          </motion.p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-8xl leading-[0.95] mb-8">
            {headingWords.map((word, i) => (
              <motion.span
                key={word}
                className={`block ${i === 0 ? "text-ivory" : i === 1 ? "text-crema" : "text-ivory"}`}
                initial={{ opacity: 0, y: 50, clipPath: "inset(100% 0 0 0)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
                transition={{
                  duration: 0.9,
                  delay: 0.4 + i * 0.15,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="text-steam/70 text-base sm:text-lg leading-relaxed max-w-lg mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            Pražíme výběrovou kávu v malých dávkách. Každý šálek je
            promyšlený — od zrna po crema. Zažijte tmavou stranu pražení.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <a
              href="#drinks"
              className="group relative inline-flex items-center justify-center gap-3 bg-crema text-espresso font-semibold text-sm tracking-wider px-8 py-4 overflow-hidden transition-all duration-500"
            >
              <span className="absolute inset-0 bg-bronze translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <span className="relative group-hover:text-ivory transition-colors duration-500">
                Prozkoumat nabídku
              </span>
              <svg
                className="relative w-4 h-4 group-hover:text-ivory transition-colors duration-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <a
              href="#beans"
              className="inline-flex items-center justify-center gap-2 border border-ivory/20 text-ivory/80 font-medium text-sm tracking-wider px-8 py-4 hover:border-crema/40 hover:text-crema transition-all duration-500"
            >
              Naše zrna
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(199,154,90,0.3), transparent)",
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 1.5 }}
      />

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-5 h-8 border border-ivory/20 rounded-full flex items-start justify-center p-1.5">
          <motion.div
            className="w-1 h-2 bg-crema/50 rounded-full"
            animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
