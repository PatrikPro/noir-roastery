"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND, NAV_LINKS } from "@/lib/data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-espresso/90 backdrop-blur-md border-b border-walnut/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16 lg:h-20">
          <a href="#" className="flex items-center gap-3 group">
            <span className="text-2xl lg:text-3xl font-serif font-bold tracking-wider text-ivory group-hover:text-crema transition-colors">
              {BRAND.name}
            </span>
            <span className="hidden sm:block w-px h-5 bg-walnut" />
            <span className="hidden sm:block text-[10px] tracking-[0.3em] uppercase text-steam/50 font-medium">
              Roastery
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-steam/60 hover:text-crema text-sm tracking-wide transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#visit"
              className="ml-2 px-5 py-2 border border-crema/30 text-crema text-sm tracking-wide rounded-sm hover:bg-crema/10 transition-all duration-300"
            >
              Rezervace
            </a>
          </nav>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
          >
            <motion.span
              className="block w-6 h-px bg-ivory"
              animate={mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="block w-6 h-px bg-ivory"
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block w-6 h-px bg-ivory"
              animate={mobileOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-espresso/98 backdrop-blur-lg flex flex-col items-center justify-center gap-6"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: i * 0.08 }}
                className="text-ivory text-2xl font-serif tracking-wide hover:text-crema transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#visit"
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-4 px-8 py-3 border border-crema/40 text-crema tracking-wider text-sm hover:bg-crema/10 transition-colors"
            >
              Rezervace
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
