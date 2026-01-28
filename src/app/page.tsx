import Link from "next/link";
import { ArrowRight, Check, Sparkles, FileText, Zap, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Sparkles,
    title: "AI-Written Bullets",
    description: "Turn boring job descriptions into achievement-focused bullet points that recruiters love.",
  },
  {
    icon: Target,
    title: "ATS-Optimized",
    description: "Built to pass Applicant Tracking Systems. Your resume actually gets seen by humans.",
  },
  {
    icon: FileText,
    title: "Beautiful Templates",
    description: "Professional designs that look great on screen and paper. Export to PDF instantly.",
  },
];

const pricing = [
  {
    name: "Single Resume",
    price: "$9",
    description: "One polished resume",
    features: ["AI-written bullet points", "ATS optimization", "PDF export", "1 template"],
    popular: false,
  },
  {
    name: "Job Seeker",
    price: "$19",
    description: "Everything you need",
    features: ["Unlimited resumes", "All templates", "Cover letter generator", "LinkedIn optimization", "Priority support"],
    popular: true,
  },
  {
    name: "Career Pro",
    price: "$39",
    period: "/year",
    description: "For serious professionals",
    features: ["Everything in Job Seeker", "Resume analytics", "Interview prep guides", "1-on-1 review session"],
    popular: false,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="text-xl font-bold">
            Resume<span className="text-emerald-400">AI</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="#pricing" className="text-sm text-white/60 hover:text-white transition-colors">
              Pricing
            </Link>
            <Link href="/builder">
              <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-black font-semibold">
                Build Resume
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-400 mb-8">
            <Zap className="w-4 h-4" />
            Land interviews 3x faster
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Resumes that actually
            <br />
            <span className="text-emerald-400">get you hired</span>
          </h1>
          
          <p className="text-xl text-white/50 max-w-2xl mx-auto mb-10">
            AI writes your bullet points. ATS optimization built in. 
            Stop guessing what recruiters want to see.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/builder">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-black font-semibold text-lg px-8 gap-2">
                Build Your Resume Free
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <span className="text-white/40 text-sm">No credit card required</span>
          </div>
        </div>
      </section>

      {/* Problem/Solution */}
      <section className="py-20 px-6 border-y border-white/5">
        <div className="mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-red-400">The problem</h2>
              <ul className="space-y-3 text-white/60">
                <li>• You stare at a blank page for hours</li>
                <li>• Your bullet points sound generic and boring</li>
                <li>• You have no idea if ATS will reject you</li>
                <li>• Templates from Word look like 2005</li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4 text-emerald-400">The solution</h2>
              <ul className="space-y-3 text-white/60">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  AI writes compelling achievement bullets
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  Real-time ATS score and suggestions
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  Modern templates designed for 2026
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  Export-ready PDF in minutes
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-4">Why job seekers love ResumeAI</h2>
          <p className="text-white/50 text-center mb-16">Built by hiring managers who know what actually gets you interviews.</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/10 mb-5">
                  <feature.icon className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/50">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 bg-white/[0.02]">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-4">Invest in your career</h2>
          <p className="text-white/50 text-center mb-16">One good interview is worth 100x what you pay here.</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.map((plan, i) => (
              <div 
                key={i} 
                className={`rounded-2xl border p-6 ${
                  plan.popular 
                    ? 'border-emerald-500 bg-emerald-500/5 relative' 
                    : 'border-white/10 bg-white/[0.02]'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-black text-xs font-semibold px-3 py-1 rounded-full">
                    Best Value
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-1">{plan.name}</h3>
                  <p className="text-white/50 text-sm">{plan.description}</p>
                </div>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-white/50">{plan.period}</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span className="text-white/70">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/builder">
                  <Button 
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-emerald-500 hover:bg-emerald-600 text-black' 
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">Your dream job is one resume away</h2>
          <p className="text-white/50 mb-8">Join thousands who&apos;ve landed interviews at top companies.</p>
          <Link href="/builder">
            <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-black font-semibold text-lg px-8 gap-2">
              Build Your Resume Now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5">
        <div className="mx-auto max-w-6xl flex items-center justify-between text-sm text-white/40">
          <span>© 2026 ResumeAI</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white/60">Privacy</Link>
            <Link href="/terms" className="hover:text-white/60">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
