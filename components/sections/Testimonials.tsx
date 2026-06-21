"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const go = (dir: number) => {
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
  };

  return (
    <section className="bg-cream px-6 py-28 md:px-10">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <span className="mb-6 block text-sm uppercase tracking-[0.3em] text-brown">Client Stories</span>
        </Reveal>

        <div className="relative min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
            >
              <p className="text-2xl font-medium leading-relaxed text-navy md:text-3xl">
                &ldquo;{current.quote}&rdquo;
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <Image src={current.image} alt={current.name} fill className="object-cover" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-navy">{current.name}</p>
                  <p className="text-sm text-navy/60">{current.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button data-cursor onClick={() => go(-1)} aria-label="Previous" className="h-10 w-10 rounded-full border border-navy/30 text-navy transition-colors hover:bg-navy hover:text-cream">
            &larr;
          </button>
          <div className="flex gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                data-cursor
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 w-6 rounded-full transition-colors ${i === index ? "bg-brown" : "bg-navy/20"}`}
              />
            ))}
          </div>
          <button data-cursor onClick={() => go(1)} aria-label="Next" className="h-10 w-10 rounded-full border border-navy/30 text-navy transition-colors hover:bg-navy hover:text-cream">
            &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
