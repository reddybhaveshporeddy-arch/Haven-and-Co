import { properties } from "@/lib/data";
import { notFound } from "next/navigation";
import PropertyGallery from "@/components/PropertyGallery";
import ContactForm from "@/components/ContactForm";
import PropertyCard from "@/components/PropertyCard";
import { Reveal } from "@/components/ui/Reveal";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(price);
}

export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = properties.find((p) => p.id === params.id);
  if (!property) notFound();

  const similar = properties.filter((p) => p.id !== property.id && p.type === property.type).slice(0, 3);

  return (
    <div className="bg-cream pb-28 pt-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <span className="text-xs uppercase tracking-widest text-brown">{property.status} &middot; {property.type}</span>
          <h1 className="mt-2 text-4xl font-extrabold text-navy md:text-6xl">{property.title}</h1>
          <p className="mt-2 text-navy/60">{property.location}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <PropertyGallery images={property.images} title={property.title} />
        </Reveal>

        <div className="mt-16 grid gap-16 md:grid-cols-[1.6fr_1fr]">
          <div>
            <Reveal>
              <div className="flex flex-wrap gap-8 border-y border-navy/15 py-8 text-navy">
                <div>
                  <p className="text-2xl font-extrabold text-brown">{formatPrice(property.price)}</p>
                  <p className="text-xs uppercase tracking-widest text-navy/50">Price</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold">{property.beds}</p>
                  <p className="text-xs uppercase tracking-widest text-navy/50">Bedrooms</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold">{property.baths}</p>
                  <p className="text-xs uppercase tracking-widest text-navy/50">Bathrooms</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold">{property.sqft.toLocaleString()}</p>
                  <p className="text-xs uppercase tracking-widest text-navy/50">Sq Ft</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <h2 className="text-2xl font-bold text-navy">About this property</h2>
              <p className="mt-4 leading-relaxed text-navy/70">{property.description}</p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10">
              <h2 className="text-2xl font-bold text-navy">Features</h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 text-navy/70">
                {property.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brown" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2} className="mt-10">
              <h2 className="text-2xl font-bold text-navy">Location</h2>
              <div className="mt-4 flex aspect-[16/7] items-center justify-center rounded-lg bg-navy/10 text-navy/40">
                Map embed placeholder — {property.location}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-xl border border-navy/15 bg-white/40 p-8">
              <h3 className="text-xl font-bold text-navy">Request a private viewing</h3>
              <p className="mt-2 text-sm text-navy/60">A specialist will respond within one business day.</p>
              <ContactForm propertyTitle={property.title} />
            </div>
          </Reveal>
        </div>

        {similar.length > 0 && (
          <div className="mt-28">
            <Reveal>
              <h2 className="mb-10 text-3xl font-extrabold uppercase text-navy">Similar Properties</h2>
            </Reveal>
            <div className="grid gap-x-8 gap-y-16 md:grid-cols-3">
              {similar.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.1}>
                  <PropertyCard property={p} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
