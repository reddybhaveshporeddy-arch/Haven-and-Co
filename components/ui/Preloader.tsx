"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoading(false);
      return;
    }
    const interval = setInterval(() => {
      setCount((c) => {
        if (c >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 400);
          return 100;
        }
        return c + Math.ceil(Math.random() * 8);
      });
    }, 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-navy text-cream"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.div
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-6"
          >
            <span className="font-sans text-sm uppercase tracking-[0.3em] text-tan">Haven & Co.</span>
            <span className="font-sans text-6xl font-extrabold tabular-nums">{Math.min(count, 100)}%</span>
          </motion.div>
          <motion.div
            exit={{ scaleX: 1.4, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute bottom-0 left-0 h-[3px] bg-brown"
            style={{ width: `${Math.min(count, 100)}%` }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
