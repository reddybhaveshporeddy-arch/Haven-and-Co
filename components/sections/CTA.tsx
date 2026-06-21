import Marquee from "@/components/ui/Marquee";
import MagneticButton from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";

export default function CTA() {
  return (
    <section className="bg-navy py-20 text-cream">
      <Marquee
        items={["Bel Air", "Tribeca", "Malibu", "Lincoln Park", "SoMa", "Highland Park"]}
        className="border-y border-cream/10 py-6 text-cream/30"
      />

      <div className="mx-auto max-w-7xl px-6 py-20 text-center md:px-10">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-4xl font-extrabold uppercase leading-tight md:text-7xl">
            Ready to find your <span className="text-tan">next address</span>?
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-10">
            <MagneticButton
              href="/contact"
              className="inline-flex items-center rounded-full bg-brown px-10 py-5 text-sm uppercase tracking-widest text-cream transition-colors hover:bg-tan hover:text-navy"
            >
              Start the Conversation
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
