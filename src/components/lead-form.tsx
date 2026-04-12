"use client";

import { useState } from "react";

const initialState = { name: "", phone: "", email: "", message: "" };

export function LeadForm() {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, citySlug: "cincinnati-oh-roofing" })
      });

      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error || "Unable to submit request");
      }

      setFormData(initialState);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Submission failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-soft" aria-label="Request roofing estimate form">
      <h3 className="text-xl font-semibold">Request Your Free Estimate</h3>
      <p className="text-sm text-zinc-600">Tell us about your project and get connected with local Cincinnati roofing professionals.</p>
      <div>
        <label className="mb-1 block text-sm font-medium" htmlFor="name">Name</label>
        <input id="name" required minLength={2} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full rounded border border-zinc-300 px-3 py-2" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium" htmlFor="phone">Phone</label>
        <input id="phone" required pattern="[0-9+()\-\s]{7,20}" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full rounded border border-zinc-300 px-3 py-2" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium" htmlFor="email">Email</label>
        <input id="email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full rounded border border-zinc-300 px-3 py-2" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium" htmlFor="message">Message</label>
        <textarea id="message" required minLength={20} rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full rounded border border-zinc-300 px-3 py-2" placeholder="Describe your roofing issue, timeline, and property type." />
      </div>
      <button type="submit" disabled={status === "loading"} className="w-full rounded bg-brandRed px-4 py-3 font-semibold text-white transition hover:bg-red-700 disabled:opacity-60">
        {status === "loading" ? "Submitting..." : "Request a Free Estimate"}
      </button>
      {status === "success" && <p className="text-sm text-green-700">Thanks! Your request has been received. A local partner will follow up soon.</p>}
      {status === "error" && <p className="text-sm text-red-700">{error}</p>}
      <p className="text-xs text-zinc-500">Email notifications and CRM/database persistence are stub-ready in the API route.</p>
    </form>
  );
}
