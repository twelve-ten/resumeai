import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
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
        <h1>Privacy Policy</h1>
        <p className="text-zinc-400">Last updated: January 29, 2026</p>

        <h2>What we collect</h2>
        <p>When you use ResumeAI, the information you provide (job titles, experience, skills) is processed via AI to generate resume content. Your resume data is <strong>not stored permanently</strong> on our servers — it&apos;s used to generate your resume and then discarded.</p>

        <h2>What we don&apos;t do</h2>
        <ul>
          <li>We don&apos;t sell your data to third parties</li>
          <li>We don&apos;t use your resumes to train AI models</li>
          <li>We don&apos;t track you across websites</li>
          <li>We don&apos;t share your resume content with anyone</li>
        </ul>

        <h2>Analytics</h2>
        <p>We use Vercel Analytics to collect anonymous usage statistics (page views, country). No personal data is collected.</p>

        <h2>Payments</h2>
        <p>Payments are processed by Stripe. We never see or store your credit card details. See <a href="https://stripe.com/privacy" className="text-emerald-400">Stripe&apos;s privacy policy</a>.</p>

        <h2>Contact</h2>
        <p>Questions? Email us at <a href="mailto:privacy@resumeai.com" className="text-emerald-400">privacy@resumeai.com</a>.</p>
      </main>
    </div>
  );
}
