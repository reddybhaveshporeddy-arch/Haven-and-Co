import ContactForm from "@/components/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export default function ContactPage() {
  return (
    <div className="bg-cream pb-28 pt-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <span className="text-sm uppercase tracking-[0.3em] text-brown">Get in Touch</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold uppercase leading-tight text-navy md:text-7xl">
            Let&apos;s Talk About Your Next Move
          </h1>
        </Reveal>

        <div className="mt-16 grid gap-16 md:grid-cols-[1fr_1.2fr]">
          <Reveal delay={0.15}>
            <div className="space-y-8">
              <div>
                <h3 className="text-xs uppercase tracking-widest text-navy/50">Office</h3>
                <p className="mt-2 text-lg text-navy">9450 Wilshire Blvd<br />Los Angeles, CA 90212</p>
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-widest text-navy/50">Phone</h3>
                <p className="mt-2 text-lg text-navy">+1 (310) 555-0142</p>
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-widest text-navy/50">Email</h3>
                <p className="mt-2 text-lg text-navy">hello@havenandco.com</p>
              </div>
              <div className="aspect-[4/3] w-full rounded-lg bg-navy/10 flex items-center justify-center text-navy/40">
                Map embed placeholder
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="rounded-xl border border-navy/15 bg-white/40 p-8 md:p-10">
              <h3 className="text-xl font-bold text-navy">Send us a message</h3>
              <p className="mt-2 text-sm text-navy/60">We typically respond within one business day.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
