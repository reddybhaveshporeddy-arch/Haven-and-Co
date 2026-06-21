"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Property } from "@/types";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(price);
}

export default function PropertyListItem({ property }: { property: Property }) {
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    setPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <Link
      href={`/listings/${property.id}`}
      data-cursor
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMove}
      className="group relative flex items-center justify-between border-b border-navy/15 py-8 transition-colors hover:bg-navy/[0.03]"
    >
      <div>
        <h3 className="text-3xl font-extrabold text-navy md:text-4xl">{property.title}</h3>
        <p className="mt-1 text-sm uppercase tracking-widest text-navy/50">{property.location}</p>
      </div>
      <div className="flex items-center gap-8 text-right">
        <span className="hidden text-sm text-navy/60 md:block">
          {property.beds} bd &middot; {property.baths} ba
        </span>
        <span className="text-xl font-bold text-brown">{formatPrice(property.price)}</span>
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25 }}
            style={{ left: pos.x + 24, top: pos.y - 100 }}
            className="pointer-events-none fixed z-50 hidden h-44 w-64 overflow-hidden rounded-lg shadow-2xl md:block"
          >
            <Image src={property.images[0]} alt={property.title} fill className="object-cover" />
          </motion.div>
        )}
      </AnimatePresence>
    </Link>
  );
}
