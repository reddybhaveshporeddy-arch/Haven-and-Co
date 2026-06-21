"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Listings" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-[200] w-full transition-all duration-500 ease-smooth ${
          scrolled || open ? "bg-cream/95 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-7"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
          <Link
            href="/"
            data-cursor
            className={`font-extrabold text-xl uppercase tracking-tight transition-colors ${
              scrolled || open ? "text-navy" : "text-cream"
            }`}
          >
            Haven&nbsp;&amp;&nbsp;Co.
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                data-cursor
                className={`relative text-sm uppercase tracking-widest font-medium transition-colors group ${
                  scrolled ? "text-navy" : "text-cream"
                }`}
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-brown transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <button
            data-cursor
            onClick={() => setOpen((o) => !o)}
            className="relative z-[210] flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden"
            aria-label="Toggle menu"
          >
            <span
              className={`h-px w-6 transition-all duration-300 ${scrolled || open ? "bg-navy" : "bg-cream"} ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-6 transition-all duration-300 ${scrolled || open ? "bg-navy" : "bg-cream"} ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>

          <Link
            href="/contact"
            data-cursor
            className={`hidden md:inline-flex items-center rounded-full border px-6 py-2.5 text-sm uppercase tracking-widest transition-colors ${
              scrolled ? "border-navy text-navy hover:bg-navy hover:text-cream" : "border-cream text-cream hover:bg-cream hover:text-navy"
            }`}
          >
            Get in touch
          </Link>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-[190] flex flex-col justify-center bg-navy px-8 md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.5 }}
                >
                  <Link
                    href={l.href}
                    data-cursor
                    className="block py-3 text-5xl font-extrabold uppercase text-cream"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
