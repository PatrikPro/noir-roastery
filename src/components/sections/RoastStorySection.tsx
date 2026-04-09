"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const STORY_PILLARS = [
  {
    number: "01",
    title: "Původ",
    text: "Vybíráme zrna přímo od farmářů z Etiopie, Kolumbie a Guatemaly. Každá šarže má svůj příběh a terroir.",
  },
  {
    number: "02",
    title: "Pražení",
    text: "Pražíme v malých dávkách na 12kg pražičce Giesen. Každý profil je vyladěný na desítky degustací.",
  },
  {
    number: "03",
    title: "Ritual",
    text: "Věříme, že příprava kávy je meditace. Pomalý proces, přesnost, a plná pozornost každému šálku.",
  },
];

export default function RoastStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-espresso via-roasted/20 to-espresso" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div>
            <RevealOnScroll>
              <p className="text-crema/80 text-sm tracking-[0.25em] uppercase font-medium mb-4">
                Náš příběh
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ivory leading-tight mb-8">
                Od zeleného zrna
                <br />
                <span className="text-crema">po zlatou crema</span>
              </h2>
            </RevealOnScroll>

            <RevealOnScroll delay={0.2}>
              <p className="text-steam/60 text-lg leading-relaxed mb-12 max-w-lg">
                NOIR vznikl z posedlosti tmavým pražením a víry, že každé zrno
                si zaslouží být pochopeno. Nehoníme trendy — hledáme hloubku,
                charakter a pravost.
              </p>
            </RevealOnScroll>

            <div className="space-y-8">
              {STORY_PILLARS.map((pillar, i) => (
                <RevealOnScroll key={pillar.number} delay={0.3 + i * 0.1}>
                  <div className="flex gap-5 group">
                    <span className="font-serif text-3xl text-crema/20 group-hover:text-crema/50 transition-colors duration-500 shrink-0 w-10">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-ivory mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-steam/50 text-sm leading-relaxed">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          <RevealOnScroll direction="right" delay={0.2}>
            <div className="relative">
              <motion.div
                className="relative aspect-[3/4] overflow-hidden"
                style={{ y: imageY }}
              >
                <Image
                  src="/images/roast-process.jpg"
                  alt="Pražení kávových zrn"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-espresso/20" />
              </motion.div>

              <div className="absolute -bottom-6 -left-6 bg-roasted/80 backdrop-blur-sm border border-walnut/30 p-6 max-w-[240px]">
                <p className="font-serif text-3xl text-crema mb-1">2019</p>
                <p className="text-steam/50 text-xs tracking-wider uppercase">
                  Rok založení pražírny
                </p>
              </div>

              <div className="absolute -top-3 -right-3 w-24 h-24 border border-crema/10 pointer-events-none" />
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
