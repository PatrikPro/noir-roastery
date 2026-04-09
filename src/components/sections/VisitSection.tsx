"use client";

import Image from "next/image";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { BRAND, OPENING_HOURS } from "@/lib/data";

export default function VisitSection() {
  return (
    <section id="visit" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/cafe-interior.jpg"
          alt="Interiér NOIR"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-espresso/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/95 via-espresso/80 to-espresso/95" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-16">
          <RevealOnScroll>
            <p className="text-crema/80 text-sm tracking-[0.25em] uppercase font-medium mb-4">
              Navštivte nás
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-6xl text-ivory leading-tight mb-6">
              Zažijte <span className="text-crema">NOIR</span> osobně
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="text-steam/60 text-lg max-w-xl mx-auto leading-relaxed">
              Přijďte ochutnat výběrovou kávu v prostředí, které jsme navrhli
              pro váš klid a potěšení.
            </p>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-4xl mx-auto">
          <RevealOnScroll delay={0.1}>
            <div className="text-center md:text-left">
              <p className="text-crema/60 text-[10px] tracking-[0.3em] uppercase mb-4">
                Adresa
              </p>
              <p className="text-ivory/80 text-sm leading-relaxed">
                {BRAND.address}
              </p>
              <p className="text-steam/40 text-xs mt-2">
                Metro A — Náměstí Míru
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <div className="text-center md:text-left">
              <p className="text-crema/60 text-[10px] tracking-[0.3em] uppercase mb-4">
                Otevírací doba
              </p>
              <div className="space-y-2">
                {OPENING_HOURS.map((row) => (
                  <div
                    key={row.day}
                    className="flex justify-between md:justify-start md:gap-4 text-sm"
                  >
                    <span className="text-steam/50">{row.day}</span>
                    <span className="text-ivory/80">{row.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.3}>
            <div className="text-center md:text-left">
              <p className="text-crema/60 text-[10px] tracking-[0.3em] uppercase mb-4">
                Kontakt
              </p>
              <div className="space-y-2 text-sm">
                <p className="text-ivory/80">{BRAND.phone}</p>
                <p className="text-ivory/80">{BRAND.email}</p>
                <p className="text-crema/60 mt-3">{BRAND.instagram}</p>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        <RevealOnScroll delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-16">
            <a
              href="mailto:info@noir-roastery.cz"
              className="group relative inline-flex items-center justify-center gap-3 bg-crema text-espresso font-semibold text-sm tracking-wider px-10 py-4 overflow-hidden transition-all duration-500"
            >
              <span className="absolute inset-0 bg-bronze translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <span className="relative group-hover:text-ivory transition-colors duration-500">
                Rezervovat stůl
              </span>
            </a>
            <a
              href="#beans"
              className="inline-flex items-center justify-center gap-2 border border-ivory/20 text-ivory/70 text-sm tracking-wider px-10 py-4 hover:border-crema/40 hover:text-crema transition-all duration-500"
            >
              Objednat zrna
            </a>
          </div>
        </RevealOnScroll>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(199,154,90,0.2), transparent)",
        }}
      />
    </section>
  );
}
