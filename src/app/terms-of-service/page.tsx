import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for homeimprovement.bid"
};

export default function TermsPage() {
  return (
    <main className="section-wrap py-16">
      <h1 className="text-4xl font-bold">Terms of Service</h1>
      <p className="mt-4 text-zinc-700">Effective Date: April 10, 2026</p>
      <div className="prose mt-8 max-w-none text-zinc-700">
        <p>homeimprovement.bid is a lead-generation platform and is not a direct roofing contractor.</p>
        <p>All project scope, pricing, scheduling, licensing, warranties, and insurance determinations are handled by independent service providers.</p>
        <p>Information on this site is provided as general guidance and does not constitute legal, insurance, or financial advice.</p>
        <p>By submitting a form, you agree to be contacted by phone, email, or SMS regarding your project request, subject to applicable law.</p>
      </div>
    </main>
  );
}
