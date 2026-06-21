"use client";

import { FormEvent, useState } from "react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const initial: FormState = { name: "", email: "", phone: "", message: "" };

export default function ContactForm({ propertyTitle }: { propertyTitle?: string }) {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email";
    if (!form.message.trim()) next.message = "Message is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setForm(initial);
    }
  };

  if (submitted) {
    return (
      <p className="mt-6 rounded-lg bg-brown/10 p-4 text-sm text-brown">
        Thank you — your message has been received. A specialist will reach out shortly.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      {propertyTitle && (
        <input type="hidden" value={propertyTitle} readOnly />
      )}
      <div>
        <input
          type="text"
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border-b border-navy/30 bg-transparent py-2 text-navy outline-none focus:border-brown"
        />
        {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
      </div>
      <div>
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border-b border-navy/30 bg-transparent py-2 text-navy outline-none focus:border-brown"
        />
        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
      </div>
      <div>
        <input
          type="tel"
          placeholder="Phone (optional)"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full border-b border-navy/30 bg-transparent py-2 text-navy outline-none focus:border-brown"
        />
      </div>
      <div>
        <textarea
          placeholder="Message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full border-b border-navy/30 bg-transparent py-2 text-navy outline-none focus:border-brown"
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
      </div>

      <button
        type="submit"
        data-cursor
        className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-navy px-8 py-4 text-sm uppercase tracking-widest text-cream transition-colors hover:bg-brown"
      >
        Send Message
      </button>
    </form>
  );
}
