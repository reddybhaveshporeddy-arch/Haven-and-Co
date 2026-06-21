"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { properties } from "@/lib/data";
import PropertyCard from "@/components/PropertyCard";
import PropertyListItem from "@/components/PropertyListItem";
import { Reveal } from "@/components/ui/Reveal";

const types = ["All", "House", "Villa", "Apartment", "Penthouse", "Estate"] as const;
const statuses = ["All", "For Sale", "For Rent", "Sold"] as const;

export default function ListingsPage() {
  const [type, setType] = useState<(typeof types)[number]>("All");
  const [status, setStatus] = useState<(typeof statuses)[number]>("All");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    return properties.filter(
      (p) => (type === "All" || p.type === type) && (status === "All" || p.status === status)
    );
  }, [type, status]);

  return (
    <div className="bg-cream pt-36 pb-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <h1 className="text-5xl font-extrabold uppercase text-navy md:text-7xl">Listings</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-lg text-navy/60">
            Browse our current portfolio of distinctive homes, from coastal villas to architectural city lofts.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-6 border-y border-navy/15 py-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {types.map((t) => (
              <button
                key={t}
                data-cursor
                onClick={() => setType(t)}
                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-widest transition-colors ${
                  type === t ? "border-navy bg-navy text-cream" : "border-navy/30 text-navy/70 hover:border-navy"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-wrap gap-2">
              {statuses.map((s) => (
                <button
                  key={s}
                  data-cursor
                  onClick={() => setStatus(s)}
                  className={`rounded-full border px-4 py-2 text-xs uppercase tracking-widest transition-colors ${
                    status === s ? "border-brown bg-brown text-cream" : "border-navy/30 text-navy/70 hover:border-navy"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="ml-auto flex gap-1 rounded-full border border-navy/30 p-1">
              <button
                data-cursor
                onClick={() => setView("grid")}
                className={`rounded-full px-3 py-1 text-xs uppercase ${view === "grid" ? "bg-navy text-cream" : "text-navy/60"}`}
              >
                Grid
              </button>
              <button
                data-cursor
                onClick={() => setView("list")}
                className={`rounded-full px-3 py-1 text-xs uppercase ${view === "list" ? "bg-navy text-cream" : "text-navy/60"}`}
              >
                List
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === "grid" ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-3"
            >
              {filtered.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-4"
            >
              {filtered.map((property) => (
                <PropertyListItem key={property.id} property={property} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {filtered.length === 0 && (
          <p className="mt-20 text-center text-navy/50">No properties match these filters.</p>
        )}
      </div>
    </div>
  );
}
