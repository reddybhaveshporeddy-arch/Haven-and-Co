"use client";

import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="bg-navy px-6 pt-24 pb-10 text-cream md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <h3 className="text-3xl font-extrabold uppercase">Haven &amp; Co.</h3>
            <p className="mt-4 max-w-xs text-sm text-cream/70">
              Representing the world&apos;s most distinctive properties since 2002.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs uppercase tracking-widest text-tan">Navigate</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" data-cursor className="hover:text-tan">Home</Link></li>
              <li><Link href="/listings" data-cursor className="hover:text-tan">Listings</Link></li>
              <li><Link href="/about" data-cursor className="hover:text-tan">About</Link></li>
              <li><Link href="/contact" data-cursor className="hover:text-tan">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs uppercase tracking-widest text-tan">Contact</h4>
            <ul className="space-y-2 text-sm text-cream/80">
              <li>hello@havenandco.com</li>
              <li>+1 (310) 555-0142</li>
              <li>9450 Wilshire Blvd, Los Angeles</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs uppercase tracking-widest text-tan">Newsletter</h4>
            {submitted ? (
              <p className="text-sm text-tan">You&apos;re on the list.</p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubmitted(true);
                }}
                className="flex border-b border-cream/30 pb-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full bg-transparent text-sm placeholder-cream/40 outline-none"
                />
                <button type="submit" data-cursor className="text-sm uppercase text-tan">
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-6 text-xs text-cream/50 md:flex-row md:items-center">
          <span>&copy; {new Date().getFullYear()} Haven &amp; Co. All rights reserved.</span>
          <span>Designed with intent.</span>
        </div>
      </div>
    </footer>
  );
}
