"use client";

import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";

const slides = [
  {
    label: "Photo idea 1",
    title: "Raj and Shilpa leading a meditation gathering",
    desc: "Use this as the first image if available. It immediately says: they teach together.",
    bg: "[background:linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.68)),radial-gradient(circle_at_30%_20%,#bfa77e,#5f4b38_55%,#2b2823)]",
  },
  {
    label: "Photo idea 2",
    title: "Raj speaking or guiding meditation",
    desc: "This supports his personal authority without requiring a large block of text.",
    bg: "[background:linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.68)),radial-gradient(circle_at_65%_25%,#c8b99a,#7d674f_55%,#302820)]",
  },
  {
    label: "Photo idea 3",
    title: "Shilpa leading yoga or daily sadhana",
    desc: "This makes her a visible pillar, not an add-on.",
    bg: "[background:linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.68)),radial-gradient(circle_at_40%_30%,#d7c8a4,#8b6b4f_52%,#2c2420)]",
  },
  {
    label: "Photo idea 4",
    title: "In the presence of Gurudev Sri Sri Ravi Shankar",
    desc: "Use only a warm, dignified photo that shows lineage without turning the page into an organizational site.",
    bg: "[background:linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.68)),radial-gradient(circle_at_55%_18%,#d5b98b,#806345_58%,#2a221d)]",
  },
  {
    label: "Photo idea 5",
    title: "Community, workshop, or public talk",
    desc: "This proves they have taught real groups and are not just launching a personal brand.",
    bg: "[background:linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.68)),radial-gradient(circle_at_45%_30%,#e0d1ae,#917257_55%,#2b211c)]",
  },
];

export function Carousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5200);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div
      className="relative h-[560px] max-md:h-[430px] rounded-3xl overflow-hidden shadow-[0_22px_60px_rgba(48,37,24,0.18)] max-md:order-first"
      aria-label="Teaching photo gallery"
      role="region"
    >
      <div className="absolute right-6 top-6 flex gap-1.5 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            className={cn(
              "w-2.5 h-2.5 rounded-full border border-white/80 bg-transparent cursor-pointer",
              i === current && "bg-white"
            )}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {slides.map((slide, i) => (
        <article
          key={i}
          className={cn(
            "absolute inset-0 flex flex-col justify-end p-7 text-white transition-opacity duration-[900ms]",
            slide.bg,
            i === current ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
        >
          <p className="font-sans text-xs tracking-widest uppercase opacity-85 mb-2">
            {slide.label}
          </p>
          <h3 className="text-2xl font-serif font-medium mb-2">{slide.title}</h3>
          <p className="font-sans text-[15px] text-white/88 max-w-[480px]">{slide.desc}</p>
        </article>
      ))}
    </div>
  );
}
