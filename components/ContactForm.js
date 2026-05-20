"use client";

import { useState } from "react";
import Button from "./Button";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return <p className="rounded-lg bg-green-50 p-4 text-green-800">Thank you! We will contact you soon.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Name</span>
        <input name="name" required value={form.name} onChange={handleChange} className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2" />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Email</span>
        <input type="email" name="email" required value={form.email} onChange={handleChange} className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2" />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Phone</span>
        <input type="tel" name="phone" required value={form.phone} onChange={handleChange} className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2" />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Message</span>
        <textarea name="message" rows={4} required value={form.message} onChange={handleChange} className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2" />
      </label>
      <Button type="submit">Submit</Button>
    </form>
  );
}
