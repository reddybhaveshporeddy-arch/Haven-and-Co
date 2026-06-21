import { stats } from "@/lib/data";
import Counter from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

export default function WhyUs() {
  return (
    <section className="bg-navy px-6 py-28 text-cream md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="mb-4 block text-sm uppercase tracking-[0.3em] text-tan">Why Haven &amp; Co.</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
            Two decades of representing properties that defy the ordinary — and the people who design, build, and live in them.
          </h2>
        </Reveal>

        <div className="mt-20 grid grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div>
                <p className="text-4xl font-extrabold text-tan md:text-6xl">
                  <Counter value={stat.value} suffix={stat.label.includes("%") ? "%" : "+"} />
                </p>
                <p className="mt-2 text-sm text-cream/60">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
