"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { MENU_CATEGORIES } from "@/lib/data";

export default function MenuPreviewSection() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="menu" className="py-24 lg:py-32 bg-espresso relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,42,33,0.4)_0%,transparent_70%)]" />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeading
          label="Menu"
          title="Naše nabídka"
          description="Od espresa po filtrovanou kávu, od croissantu po zrna s sebou."
        />

        <RevealOnScroll>
          <div className="flex flex-wrap justify-center gap-2 mb-14">
            {MENU_CATEGORIES.map((cat, i) => (
              <button
                key={cat.title}
                onClick={() => setActiveCategory(i)}
                className={`relative px-5 py-2.5 text-sm tracking-wider transition-all duration-300 ${
                  activeCategory === i
                    ? "text-crema"
                    : "text-steam/40 hover:text-steam/70"
                }`}
              >
                {activeCategory === i && (
                  <motion.div
                    layoutId="menu-tab"
                    className="absolute inset-0 border border-crema/30 bg-crema/5"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative">{cat.title}</span>
              </button>
            ))}
          </div>
        </RevealOnScroll>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="max-w-xl mx-auto"
          >
            <div className="space-y-0">
              {MENU_CATEGORIES[activeCategory].items.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex items-baseline justify-between py-4 border-b border-walnut/15 hover:border-walnut/40 transition-colors duration-300"
                >
                  <span className="text-ivory/80 group-hover:text-ivory text-base tracking-wide transition-colors duration-300">
                    {item.name}
                  </span>
                  <span className="flex-1 mx-4 border-b border-dotted border-walnut/20 min-w-8 mb-1" />
                  <span className="text-crema/60 group-hover:text-crema text-sm tracking-wider transition-colors duration-300">
                    {item.price}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
