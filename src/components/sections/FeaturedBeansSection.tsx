"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { FEATURED_BEAN } from "@/lib/data";

export default function FeaturedBeansSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 150,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 25,
  });

  function handleMouseMove(e: React.MouseEvent) {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(false);
  }

  const bean = FEATURED_BEAN;

  const details = [
    { label: "Původ", value: bean.origin },
    { label: "Region", value: bean.region },
    { label: "Proces", value: bean.process },
    { label: "Pražení", value: bean.roastLevel },
    { label: "Nadmořská výška", value: bean.altitude },
  ];

  return (
    <section
      id="beans"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-espresso relative overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(140,98,57,0.08)_0%,transparent_60%)]"
        style={{ y: bgY }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          label="Zrna měsíce"
          title="Vybraný single origin"
          description="Každý měsíc představujeme výjimečné zrno, které si zaslouží vaši plnou pozornost."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <RevealOnScroll direction="left">
            <motion.div
              ref={imageRef}
              className="relative mx-auto max-w-md"
              style={{
                rotateX,
                rotateY,
                transformPerspective: 1000,
                transformStyle: "preserve-3d",
              }}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={handleMouseLeave}
            >
              <div
                className={`absolute -inset-8 bg-[radial-gradient(ellipse_at_center,rgba(199,154,90,0.12)_0%,transparent_70%)] transition-opacity duration-500 ${
                  hovered ? "opacity-100" : "opacity-40"
                }`}
              />

              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/beans-featured.jpg"
                  alt={bean.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
              </div>

              <motion.div
                className="absolute -bottom-3 -right-3 w-16 h-16 border border-crema/20"
                animate={hovered ? { scale: 1.15, borderColor: "rgba(199,154,90,0.4)" } : { scale: 1, borderColor: "rgba(199,154,90,0.2)" }}
                transition={{ duration: 0.5 }}
              />
              <motion.div
                className="absolute -top-3 -left-3 w-12 h-12 border border-crema/10"
                animate={hovered ? { scale: 1.2, borderColor: "rgba(199,154,90,0.3)" } : { scale: 1, borderColor: "rgba(199,154,90,0.1)" }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          </RevealOnScroll>

          <div>
            <RevealOnScroll direction="right">
              <h3 className="font-serif text-3xl sm:text-4xl text-ivory mb-2">
                {bean.name}
              </h3>
            </RevealOnScroll>

            <RevealOnScroll direction="right" delay={0.1}>
              <p className="text-crema/60 text-sm tracking-wider uppercase mb-6">
                {bean.origin} &middot; {bean.process}
              </p>
            </RevealOnScroll>

            <RevealOnScroll direction="right" delay={0.15}>
              <p className="text-steam/60 leading-relaxed mb-8">
                {bean.description}
              </p>
            </RevealOnScroll>

            <RevealOnScroll direction="right" delay={0.2}>
              <div className="flex flex-wrap gap-3 mb-8">
                {bean.notes.map((note) => (
                  <span
                    key={note}
                    className="px-4 py-2 border border-crema/20 text-crema/70 text-xs tracking-wider uppercase hover:border-crema/50 hover:text-crema transition-all duration-300"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="right" delay={0.25}>
              <div className="grid grid-cols-2 gap-x-8 gap-y-4 mb-10 border-t border-walnut/20 pt-8">
                {details.map((d) => (
                  <div key={d.label}>
                    <p className="text-steam/30 text-[10px] tracking-[0.2em] uppercase mb-1">
                      {d.label}
                    </p>
                    <p className="text-ivory/80 text-sm">{d.value}</p>
                  </div>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="right" delay={0.3}>
              <div className="flex items-center gap-6">
                <p className="font-serif text-2xl text-crema">{bean.price}</p>
                <button className="group relative bg-crema text-espresso font-semibold text-sm tracking-wider px-8 py-3.5 overflow-hidden transition-all duration-500">
                  <span className="absolute inset-0 bg-bronze translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  <span className="relative group-hover:text-ivory transition-colors duration-500">
                    Objednat
                  </span>
                </button>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
