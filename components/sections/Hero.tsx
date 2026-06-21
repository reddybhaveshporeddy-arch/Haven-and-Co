"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero() {
  return (
    <section className="relative flex h-screen min-h-[700px] w-full items-end overflow-hidden bg-navy">
      <Image
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=80"
        alt="Cinematic luxury residence at dusk"
        fill
        priority
        className="object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-navy/40" />

      <div className="relative z-10 w-full px-6 pb-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mb-6 block text-sm uppercase tracking-[0.3em] text-tan"
          >
            Distinctive Residences, Curated
          </motion.span>

          <h1 className="overflow-hidden">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.3, duration: 1, ease: [0.65, 0, 0.35, 1] }}
              className="block font-extrabold uppercase leading-none text-cream text-hero-mobile md:text-hero-tablet lg:text-hero-desktop"
            >
              Live
            </motion.span>
          </h1>
          <h1 className="overflow-hidden">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.45, duration: 1, ease: [0.65, 0, 0.35, 1] }}
              className="block font-extrabold uppercase leading-none text-cream text-hero-mobile md:text-hero-tablet lg:text-hero-desktop"
            >
              Beyond
            </motion.span>
          </h1>
          <h1 className="overflow-hidden">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.6, duration: 1, ease: [0.65, 0, 0.35, 1] }}
              className="block font-extrabold uppercase leading-none text-tan text-hero-mobile md:text-hero-tablet lg:text-hero-desktop"
            >
              Ordinary
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between"
          >
            <p className="max-w-md text-cream/80">
              We represent a select portfolio of the world&apos;s most architecturally significant homes.
            </p>
            <MagneticButton
              href="/listings"
              className="inline-flex items-center rounded-full bg-brown px-8 py-4 text-sm uppercase tracking-widest text-cream transition-colors hover:bg-tan hover:text-navy"
            >
              View Listings
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/70"
      >
        <span className="text-[11px] uppercase tracking-widest">Scroll</span>
        <motion.span
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-cream/50"
        />
      </motion.div>
    </section>
  );
}
