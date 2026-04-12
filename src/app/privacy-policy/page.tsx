import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for homeimprovement.bid"
};

export default function PrivacyPolicyPage() {
  return (
    <main className="section-wrap py-16">
      <h1 className="text-4xl font-bold">Privacy Policy</h1>
      <p className="mt-4 text-zinc-700">Effective Date: April 10, 2026</p>
      <div className="prose mt-8 max-w-none text-zinc-700">
        <p>homeimprovement.bid collects contact and project information you submit through quote forms to connect you with service providers.</p>
        <p>We may share submitted information with local partner contractors for estimate fulfillment and related communications.</p>
        <p>We implement reasonable safeguards, but no transmission method is guaranteed to be completely secure.</p>
        <p>You may request access, correction, or deletion of your personal information by contacting our support channel.</p>
      </div>
    </main>
  );
}
