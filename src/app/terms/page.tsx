import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#060608] text-zinc-50">
      <header className="border-b border-zinc-800/50">
        <div className="mx-auto max-w-3xl px-6 py-5">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 text-sm font-bold">R</div>
            <span className="text-lg font-semibold tracking-tight">ResumeAI</span>
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-16 prose prose-invert prose-zinc">
        <h1>Terms of Service</h1>
        <p className="text-zinc-400">Last updated: January 29, 2026</p>

        <h2>Service</h2>
        <p>ResumeAI is an AI-powered resume builder that generates professional resume content from your input. The service is provided &quot;as is&quot; without warranties of any kind.</p>

        <h2>Usage</h2>
        <ul>
          <li>Free tier: 3 resume generations</li>
          <li>Don&apos;t abuse the service (no automated scraping, no illegal content)</li>
          <li>We may rate-limit or suspend accounts that abuse the service</li>
        </ul>

        <h2>Accuracy</h2>
        <p>Resume content is AI-generated and may not be 100% accurate. Always review and verify generated bullet points, summaries, and other content before using them in job applications.</p>

        <h2>Payments</h2>
        <p>Paid plans are billed monthly through Stripe. You can cancel anytime. Refunds are handled on a case-by-case basis.</p>

        <h2>Changes</h2>
        <p>We may update these terms. Continued use of the service constitutes acceptance of updated terms.</p>
      </main>
    </div>
  );
}
