import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { syne, outfit } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://resumeai.com"),
  title: {
    default: "ResumeAI - AI Resume Builder That Gets Interviews",
    template: "%s | ResumeAI",
  },
  description:
    "AI writes your resume bullet points. ATS-optimized. Go from blank page to interview-ready resume in 10 minutes. Try free.",
  keywords: [
    "AI resume builder",
    "resume writer",
    "ATS resume",
    "professional resume",
    "CV builder",
    "AI resume",
    "resume generator",
    "job application",
  ],
  authors: [{ name: "ResumeAI" }],
  creator: "ResumeAI",
  publisher: "ResumeAI",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://resumeai.com",
    siteName: "ResumeAI",
    title: "ResumeAI - AI Resume Builder That Gets Interviews",
    description:
      "AI writes your resume bullet points. ATS-optimized. Interview-ready in 10 minutes.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ResumeAI - AI Resume Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ResumeAI - AI Resume Builder That Gets Interviews",
    description:
      "AI writes your resume bullet points. ATS-optimized. Interview-ready in 10 minutes.",
    images: ["/og-image.png"],
    creator: "@resumeai",
  },
  alternates: {
    canonical: "https://resumeai.com",
  },
  category: "Technology",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "ResumeAI",
  description:
    "AI-powered resume builder that writes compelling bullet points and optimizes for ATS",
  url: "https://resumeai.com",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "9.00",
    priceCurrency: "USD",
    priceValidUntil: "2026-12-31",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "1834",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://resumeai.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${syne.variable} ${outfit.variable} font-body antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
