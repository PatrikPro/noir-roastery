"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { SIGNATURE_DRINKS, type Drink } from "@/lib/data";

function DrinkCard({ drink, index }: { drink: Drink; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 30,
  });

  function handleMouseMove(e: React.MouseEvent) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(false);
  }

  return (
    <RevealOnScroll delay={index * 0.1}>
      <motion.div
        ref={cardRef}
        className="group relative bg-roasted/40 border border-walnut/30 overflow-hidden cursor-pointer"
        style={{
          rotateX,
          rotateY,
          transformPerspective: 800,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background:
              "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(199,154,90,0.08), transparent 40%)",
          }}
        />

        <div className="relative h-56 sm:h-64 overflow-hidden">
          <Image
            src={drink.image}
            alt={drink.name}
            fill
            className={`object-cover transition-transform duration-700 ${
              hovered ? "scale-110" : "scale-100"
            }`}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-roasted via-roasted/20 to-transparent" />
          <div className="absolute bottom-4 right-4 text-crema/80 text-sm font-medium tracking-wider">
            {drink.price}
          </div>
        </div>

        <div className="relative p-6">
          <p className="text-crema/50 text-[10px] tracking-[0.3em] uppercase mb-2">
            {drink.subtitle}
          </p>
          <h3 className="font-serif text-2xl text-ivory mb-3">{drink.name}</h3>
          <p className="text-steam/50 text-sm leading-relaxed mb-4">
            {drink.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {drink.notes.map((note) => (
              <span
                key={note}
                className="text-[10px] tracking-wider uppercase text-crema/40 border border-walnut/30 px-2.5 py-1"
              >
                {note}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </RevealOnScroll>
  );
}

export default function SignatureDrinksSection() {
  return (
    <section id="drinks" className="py-24 lg:py-32 bg-espresso relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,42,33,0.5)_0%,transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          label="Signature"
          title="Nápoje, které definují náš styl"
          description="Každý nápoj je pečlivě extrahovaný a podávaný s respektem k původu zrna. Tohle není jen káva — je to zážitek."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {SIGNATURE_DRINKS.slice(0, 3).map((drink, i) => (
            <DrinkCard key={drink.name} drink={drink} index={i} />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6 mt-5 lg:mt-6 max-w-4xl mx-auto">
          {SIGNATURE_DRINKS.slice(3).map((drink, i) => (
            <DrinkCard key={drink.name} drink={drink} index={i + 3} />
          ))}
        </div>
      </div>
    </section>
  );
}
