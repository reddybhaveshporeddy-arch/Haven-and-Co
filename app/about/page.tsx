import Image from "next/image";
import { team } from "@/lib/data";
import { Reveal, RevealImage } from "@/components/ui/Reveal";

export default function AboutPage() {
  return (
    <div className="bg-cream pb-28 pt-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <span className="text-sm uppercase tracking-[0.3em] text-brown">Our Story</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold uppercase leading-tight text-navy md:text-7xl">
            Built on Taste, Trust, and Tenacity
          </h1>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <RevealImage className="relative aspect-[4/5] overflow-hidden rounded-xl">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80"
              alt="Modern architectural residence"
              fill
              className="object-cover"
            />
          </RevealImage>
          <div className="flex flex-col justify-center gap-6 text-navy/70">
            <Reveal>
              <p className="text-lg leading-relaxed">
                Founded in 2002, Haven &amp; Co. began with a single conviction: that a home worth living in deserves
                representation worth trusting. What started as a two-person practice in Los Angeles has grown into a
                nationally recognized brokerage for architecturally significant property.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed">
                We don&apos;t list houses — we tell the story of how a space is meant to be lived in, and we connect
                that story with the people who&apos;ll carry it forward. Every listing is treated like a creative
                brief, not a transaction.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div>
                  <p className="text-4xl font-extrabold text-brown">22+</p>
                  <p className="text-sm uppercase tracking-widest text-navy/50">Years in Business</p>
                </div>
                <div>
                  <p className="text-4xl font-extrabold text-brown">$1.85B</p>
                  <p className="text-sm uppercase tracking-widest text-navy/50">Total Sales Volume</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-28">
          <Reveal>
            <h2 className="mb-12 text-3xl font-extrabold uppercase text-navy md:text-5xl">The Team</h2>
          </Reveal>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.id} delay={i * 0.08}>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-lg" data-cursor>
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 text-cream">
                    <p className="font-bold">{member.name}</p>
                    <p className="text-xs text-cream/70">{member.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
