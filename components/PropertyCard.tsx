"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Property } from "@/types";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(price);
}

export default function PropertyCard({ property, index = 0 }: { property: Property; index?: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={`/listings/${property.id}`}
      data-cursor
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-navy">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={index < 2}
          className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <span className="absolute top-4 left-4 rounded-full bg-cream/90 px-3 py-1 text-[11px] uppercase tracking-widest text-navy">
          {property.status}
        </span>

        <div
          className={`absolute inset-x-0 bottom-0 translate-y-4 p-5 text-cream opacity-0 transition-all duration-500 ease-smooth ${
            hovered ? "translate-y-0 opacity-100" : ""
          }`}
        >
          <p className="text-2xl font-extrabold">{formatPrice(property.price)}</p>
          <p className="text-sm text-cream/80">
            {property.beds} bd &middot; {property.baths} ba &middot; {property.sqft.toLocaleString()} sqft
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <div>
          <h3 className="text-lg font-bold text-navy">{property.title}</h3>
          <p className="text-sm text-navy/60">{property.location}</p>
        </div>
        <span className="text-xs uppercase tracking-widest text-brown">{property.type}</span>
      </div>
    </Link>
  );
}
