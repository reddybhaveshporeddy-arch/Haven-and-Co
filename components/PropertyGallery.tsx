"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export default function PropertyGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-navy">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-0"
          >
            <Image src={images[active]} alt={`${title} photo ${active + 1}`} fill priority className="object-cover" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex gap-3 overflow-x-auto">
        {images.map((img, i) => (
          <button
            key={img}
            data-cursor
            onClick={() => setActive(i)}
            className={`relative h-20 w-32 flex-shrink-0 overflow-hidden rounded-md border-2 transition-colors ${
              active === i ? "border-brown" : "border-transparent opacity-70"
            }`}
          >
            <Image src={img} alt={`${title} thumbnail ${i + 1}`} fill className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
