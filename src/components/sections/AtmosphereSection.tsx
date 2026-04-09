"use client";

import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { ATMOSPHERE_IMAGES } from "@/lib/data";

export default function AtmosphereSection() {
  return (
    <section id="atmosphere" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-espresso via-roasted/10 to-espresso" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          label="Atmosféra"
          title="Místo, kde se čas zpomalí"
          description="Walnut, bronz, měkké světlo a vůně čerstvě praženého zrna. Tohle je NOIR."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 auto-rows-[200px] lg:auto-rows-[280px]">
          {ATMOSPHERE_IMAGES.map((img, i) => (
            <RevealOnScroll
              key={img.src}
              delay={i * 0.1}
              className={img.span === "large" ? "col-span-2 row-span-1" : "col-span-1 row-span-1"}
            >
              <div className="group relative h-full overflow-hidden cursor-pointer">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes={
                    img.span === "large"
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 1024px) 50vw, 25vw"
                  }
                />
                <div className="absolute inset-0 bg-espresso/20 group-hover:bg-espresso/10 transition-colors duration-500" />
                <div className="absolute inset-0 border border-ivory/0 group-hover:border-ivory/10 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-espresso/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="text-ivory/80 text-xs tracking-wider">{img.alt}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
