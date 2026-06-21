"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { neighborhoods } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger);

export default function Neighborhoods() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const isMobile = window.innerWidth < 768;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".neighborhood-img");
      cards.forEach((card) => {
        gsap.to(card, {
          yPercent: isMobile ? -8 : -18,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-cream px-6 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="mb-16 text-4xl font-extrabold uppercase text-navy md:text-6xl">
            Featured Neighborhoods
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {neighborhoods.map((n, i) => (
            <Reveal key={n.name} delay={i * 0.08} className="overflow-hidden">
              <div className="group relative aspect-[3/4] overflow-hidden" data-cursor>
                <div className="neighborhood-img absolute inset-0 -top-6 -bottom-6">
                  <Image
                    src={n.image}
                    alt={n.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 text-cream">
                  <p className="text-xl font-extrabold">{n.name}</p>
                  <p className="text-xs uppercase tracking-widest text-cream/70">{n.count} listings</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
