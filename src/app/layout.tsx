import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { syne, outfit } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "ResumeAI - AI Resume Builder That Gets You Hired",
  description: "Staring at a blank resume? AI writes your bullet points. ATS optimization built in. Go from blank page to interview-ready resume in 10 minutes.",
  keywords: "AI resume builder, resume writer, ATS resume, professional resume, CV builder, resume AI",
  openGraph: {
    title: "ResumeAI - AI Resume Builder That Gets You Hired",
    description: "AI writes your bullet points. ATS optimization built in. Interview-ready in 10 minutes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${syne.variable} ${outfit.variable} font-body antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
