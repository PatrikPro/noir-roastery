"use client";

import RevealOnScroll from "./RevealOnScroll";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignClass} mb-16 lg:mb-20`}>
      {label && (
        <RevealOnScroll>
          <p className="text-crema/80 text-sm tracking-[0.25em] uppercase font-medium mb-4">
            {label}
          </p>
        </RevealOnScroll>
      )}
      <RevealOnScroll delay={0.1}>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ivory leading-tight">
          {title}
        </h2>
      </RevealOnScroll>
      {description && (
        <RevealOnScroll delay={0.2}>
          <p className="mt-5 text-steam/70 text-lg leading-relaxed">
            {description}
          </p>
        </RevealOnScroll>
      )}
    </div>
  );
}
