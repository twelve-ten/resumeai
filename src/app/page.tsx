"use client";

import Link from "next/link";
import { ArrowRight, Check, Clock, FileText, Sparkles, Star, ChevronDown, Target, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const faqs = [
  {
    q: "Will recruiters know this was AI-written?",
    a: "No. Our AI writes like a professional resume writer, not a robot. The bullet points are achievement-focused and natural-sounding. Recruiters see results, not AI tells.",
  },
  {
    q: "Will this pass ATS systems?",
    a: "Yes. Every resume is optimized for Applicant Tracking Systems. We use industry-standard formatting, proper keywords, and clean structure that ATS software loves.",
  },
  {
    q: "Can I edit the AI-generated content?",
    a: "Absolutely. The AI gives you a strong starting point. Edit anything you want - it's your resume. Most people tweak 10-20% to add personal touches.",
  },
  {
    q: "What format do I get?",
    a: "Clean PDF that looks great on screen and paper. Standard formatting that works everywhere - job sites, email attachments, printed copies.",
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#060608] text-white overflow-hidden">
      {/* Grain overlay */}
      <div 
        className="fixed inset-0 opacity-[0.02] pointer-events-none z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Gradient orbs */}
      <div className="fixed top-1/3 -right-1/4 w-[700px] h-[700px] bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-transparent rounded-full blur-3xl" />
      <div className="fixed bottom-1/3 -left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-500/10 via-cyan-500/5 to-transparent rounded-full blur-3xl" />

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-white/5 bg-[#060608]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="font-display text-xl font-bold tracking-tight">
            Resume<span className="text-emerald-400">AI</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="#pricing" className="text-sm text-white/50 hover:text-white transition-colors">
              Pricing
            </Link>
            <Link href="#faq" className="text-sm text-white/50 hover:text-white transition-colors">
              FAQ
            </Link>
            <Link href="/builder">
              <Button size="sm" className="bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-full px-5">
                Build Resume
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 pt-32 pb-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          {/* Social proof */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 text-sm mb-8">
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 border-2 border-[#060608]" />
              ))}
            </div>
            <span className="text-white/70">8,234 resumes created this week</span>
          </div>
          
          {/* Rhetorical question headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            <span className="text-white/40">Staring at a</span> blank resume
            <br />
            <span className="text-white/40">wondering</span>{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 bg-clip-text text-transparent">
              what to write?
            </span>
          </h1>
          
          {/* Specific subheadline */}
          <p className="text-xl sm:text-2xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            AI writes your bullet points. ATS optimization built in.
            Go from blank page to{" "}
            <span className="text-white font-medium">interview-ready resume</span>{" "}
            in 10 minutes.
          </p>
          
          {/* Strong CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link href="/builder">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-lg px-8 h-14 rounded-full gap-2 shadow-[0_0_30px_rgba(52,211,153,0.3)] hover:shadow-[0_0_40px_rgba(52,211,153,0.4)] transition-all">
                Build Your Resume Free
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
          
          {/* Risk reversal */}
          <div className="flex items-center justify-center gap-6 text-sm text-white/40">
            <span className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-400" />
              No credit card
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-400" />
              10 minutes
            </span>
            <span className="flex items-center gap-1.5">
              <Target className="w-4 h-4 text-emerald-400" />
              ATS-optimized
            </span>
          </div>
        </div>
      </section>

      {/* Problem section */}
      <section className="relative z-10 py-20 px-6 border-t border-white/5">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Why most resumes <span className="text-red-400">fail</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { pain: "Generic bullet points that sound like everyone else's", icon: "😴" },
              { pain: "Rejected by ATS before a human ever sees it", icon: "🤖" },
              { pain: "Hours spent wordsmithing with no results", icon: "⏰" },
            ].map((item, i) => (
              <div key={i} className="text-center p-6 rounded-2xl border border-red-500/10 bg-red-500/5">
                <div className="text-4xl mb-4">{item.icon}</div>
                <p className="text-white/70">{item.pain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution / How it works */}
      <section className="relative z-10 py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              How ResumeAI works
            </h2>
            <p className="text-white/50">Three steps to a resume that actually gets interviews.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                step: "1", 
                title: "Enter your experience", 
                desc: "Just the basics - job titles, companies, rough descriptions. No need to be a writer.",
                icon: "✏️"
              },
              { 
                step: "2", 
                title: "AI writes your bullets", 
                desc: "Achievement-focused, metrics-driven bullet points that recruiters actually want to read.",
                icon: "🤖"
              },
              { 
                step: "3", 
                title: "Download & apply", 
                desc: "ATS-optimized PDF ready for job applications. Clean, professional, proven format.",
                icon: "📄"
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-display font-bold text-emerald-500/10 absolute -top-4 -left-2">
                  {item.step}
                </div>
                <div className="relative p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="font-display text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-white/50 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 py-20 px-6 bg-white/[0.01]">
        <div className="mx-auto max-w-5xl">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: "AI-Powered Writing",
                description: "Turn 'handled customer inquiries' into 'Resolved 50+ customer issues daily, achieving 98% satisfaction rating.'",
              },
              {
                icon: Target,
                title: "ATS Optimization",
                description: "Built to pass Applicant Tracking Systems. Your resume actually gets seen by humans.",
              },
              {
                icon: FileText,
                title: "Professional Templates",
                description: "Clean, modern designs that work across industries. Looks great on screen and paper.",
              },
            ].map((feature, i) => (
              <div key={i} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/10 mb-5">
                  <feature.icon className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/50 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="relative z-10 py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold">
              People are landing interviews
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "Applied to 12 jobs with my old resume - nothing. Applied to 5 with ResumeAI - got 3 interviews. The AI bullet points actually work.",
                author: "David M.",
                role: "Now at Amazon",
                rating: 5,
              },
              {
                quote: "I'm a terrible writer. This tool turned my rambling job descriptions into punchy, impressive bullets. Worth every penny.",
                author: "Lisa T.",
                role: "Marketing Manager",
                rating: 5,
              },
              {
                quote: "Finally passed ATS screening. Got my first callback in 6 months of job hunting. Wish I found this sooner.",
                author: "James K.",
                role: "Software Developer",
                rating: 5,
              },
            ].map((testimonial, i) => (
              <div key={i} className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                  ))}
                </div>
                <p className="text-white/80 mb-4 text-sm leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
                <div>
                  <div className="font-semibold text-sm">{testimonial.author}</div>
                  <div className="text-xs text-white/40">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative z-10 py-20 px-6 border-t border-white/5">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              One resume could change everything
            </h2>
            <p className="text-white/50">What&apos;s your dream job worth?</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Single",
                price: "$9",
                description: "One polished resume",
                features: ["AI-written bullets", "ATS optimization", "PDF export", "1 template"],
                popular: false,
              },
              {
                name: "Job Seeker",
                price: "$19",
                description: "Everything you need",
                features: ["Unlimited versions", "All templates", "Cover letter AI", "LinkedIn optimizer", "Priority support"],
                popular: true,
              },
              {
                name: "Career Pro",
                price: "$39",
                period: "/year",
                description: "For serious careers",
                features: ["Everything in Job Seeker", "Resume analytics", "Interview prep", "Salary negotiation guide"],
                popular: false,
              },
            ].map((plan, i) => (
              <div 
                key={i} 
                className={`relative p-6 rounded-2xl border ${
                  plan.popular 
                    ? 'border-emerald-500/50 bg-emerald-500/5' 
                    : 'border-white/5 bg-white/[0.02]'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-4">
                  <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
                  <p className="text-sm text-white/40">{plan.description}</p>
                </div>
                <div className="mb-6">
                  <span className="font-display text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-white/50">{plan.period}</span>}
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-white/60">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/builder">
                  <Button 
                    className={`w-full rounded-full ${
                      plan.popular 
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-black font-semibold' 
                        : 'bg-white/5 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    Start Building
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative z-10 py-20 px-6">
        <div className="mx-auto max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold">
              Common questions
            </h2>
          </div>
          
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-white/5 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-5 text-left flex items-center justify-between hover:bg-white/[0.02] transition-colors"
                >
                  <span className="font-medium">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-white/40 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-white/60 text-sm">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 py-24 px-6 border-t border-white/5">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Your resume is your first impression.
            <br />
            <span className="text-emerald-400">Make it unforgettable.</span>
          </h2>
          <p className="text-white/50 mb-8">
            Join 8,000+ people who stopped guessing and started getting interviews.
          </p>
          <Link href="/builder">
            <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-lg px-10 h-14 rounded-full gap-2 shadow-[0_0_30px_rgba(52,211,153,0.3)]">
              Build Your Resume Now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-6 border-t border-white/5">
        <div className="mx-auto max-w-6xl flex items-center justify-between text-sm text-white/30">
          <span>© 2026 ResumeAI</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white/50">Privacy</Link>
            <Link href="/terms" className="hover:text-white/50">Terms</Link>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .font-display {
          font-family: var(--font-display), system-ui, sans-serif;
        }
      `}</style>
    </div>
  );
}
