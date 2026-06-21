import { properties } from "@/lib/data";
import PropertyCard from "@/components/PropertyCard";
import { Reveal } from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

export default function FeaturedListings() {
  const featured = properties.filter((p) => p.featured);

  return (
    <section className="bg-cream px-6 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <h2 className="text-4xl font-extrabold uppercase text-navy md:text-6xl">
              Featured<br />Properties
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <MagneticButton
              href="/listings"
              className="inline-flex items-center rounded-full border border-navy px-7 py-3 text-sm uppercase tracking-widest text-navy transition-colors hover:bg-navy hover:text-cream"
            >
              All Listings
            </MagneticButton>
          </Reveal>
        </div>

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-3">
          {featured.map((property, i) => (
            <Reveal key={property.id} delay={i * 0.1} y={80} className={i === 1 ? "md:mt-16" : ""}>
              <PropertyCard property={property} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
