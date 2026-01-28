"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2, Sparkles, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Experience {
  id: string;
  company: string;
  role: string;
  dates: string;
  description: string;
  bullets: string;
}

interface Education {
  id: string;
  school: string;
  degree: string;
  dates: string;
}

export default function ResumeBuilder() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [summary, setSummary] = useState("");
  const [experiences, setExperiences] = useState<Experience[]>([
    { id: "1", company: "", role: "", dates: "", description: "", bullets: "" },
  ]);
  const [education, setEducation] = useState<Education[]>([
    { id: "1", school: "", degree: "", dates: "" },
  ]);
  const [skills, setSkills] = useState("");
  const [isEnhancing, setIsEnhancing] = useState<string | null>(null);

  const addExperience = () => {
    setExperiences([
      ...experiences,
      { id: Date.now().toString(), company: "", role: "", dates: "", description: "", bullets: "" },
    ]);
  };

  const removeExperience = (id: string) => {
    if (experiences.length > 1) {
      setExperiences(experiences.filter((e) => e.id !== id));
    }
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    setExperiences(experiences.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  const enhanceBullets = async (exp: Experience) => {
    if (!exp.role || !exp.description) return;
    
    setIsEnhancing(exp.id);
    try {
      const response = await fetch("/api/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: exp.role, description: exp.description, type: "bullets" }),
      });
      const data = await response.json();
      if (data.success) {
        updateExperience(exp.id, "bullets", data.text);
      }
    } catch (error) {
      console.error("Enhancement failed:", error);
    } finally {
      setIsEnhancing(null);
    }
  };

  const enhanceSummary = async () => {
    const experienceText = experiences
      .map((e) => `${e.role} at ${e.company}`)
      .filter((t) => t !== " at ")
      .join(", ");
    
    if (!experienceText && !skills) return;
    
    setIsEnhancing("summary");
    try {
      const response = await fetch("/api/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: `Experience: ${experienceText}. Skills: ${skills}`,
          type: "summary",
        }),
      });
      const data = await response.json();
      if (data.success) {
        setSummary(data.text);
      }
    } catch (error) {
      console.error("Enhancement failed:", error);
    } finally {
      setIsEnhancing(null);
    }
  };

  const addEducation = () => {
    setEducation([...education, { id: Date.now().toString(), school: "", degree: "", dates: "" }]);
  };

  const removeEducation = (id: string) => {
    if (education.length > 1) {
      setEducation(education.filter((e) => e.id !== id));
    }
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setEducation(education.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-white/5 sticky top-0 bg-slate-950/80 backdrop-blur-xl z-50">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Link>
            <div className="h-4 w-px bg-white/20" />
            <h1 className="text-lg font-semibold">
              Resume<span className="text-emerald-400">AI</span> Builder
            </h1>
          </div>
          <Button className="bg-emerald-500 hover:bg-emerald-600 text-black font-semibold gap-2">
            <Download className="w-4 h-4" />
            Export PDF
          </Button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid lg:grid-cols-[1fr_400px] gap-8">
          {/* Form */}
          <div className="space-y-8">
            {/* Personal Info */}
            <section className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="text-lg font-semibold mb-4">Personal Information</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="bg-white/5 border-white/10"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="bg-white/5 border-white/10"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 123-4567"
                    className="bg-white/5 border-white/10"
                  />
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="San Francisco, CA"
                    className="bg-white/5 border-white/10"
                  />
                </div>
              </div>
            </section>

            {/* Summary */}
            <section className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Professional Summary</h2>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={enhanceSummary}
                  disabled={isEnhancing === "summary"}
                  className="gap-2 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
                >
                  {isEnhancing === "summary" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  AI Write
                </Button>
              </div>
              <Textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="A brief 2-3 sentence summary of your professional background and key strengths..."
                className="bg-white/5 border-white/10 min-h-[100px]"
              />
            </section>

            {/* Experience */}
            <section className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="text-lg font-semibold mb-4">Work Experience</h2>
              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <div key={exp.id} className="p-4 rounded-lg bg-white/[0.02] border border-white/5">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-white/50">Position {index + 1}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeExperience(exp.id)}
                        disabled={experiences.length === 1}
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <Label>Company</Label>
                        <Input
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                          placeholder="Google"
                          className="bg-white/5 border-white/10"
                        />
                      </div>
                      <div>
                        <Label>Job Title</Label>
                        <Input
                          value={exp.role}
                          onChange={(e) => updateExperience(exp.id, "role", e.target.value)}
                          placeholder="Senior Software Engineer"
                          className="bg-white/5 border-white/10"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label>Dates</Label>
                        <Input
                          value={exp.dates}
                          onChange={(e) => updateExperience(exp.id, "dates", e.target.value)}
                          placeholder="Jan 2020 - Present"
                          className="bg-white/5 border-white/10"
                        />
                      </div>
                    </div>
                    <div className="mb-4">
                      <Label>What did you do? (AI will enhance this)</Label>
                      <Textarea
                        value={exp.description}
                        onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                        placeholder="Describe your responsibilities and achievements in plain language..."
                        className="bg-white/5 border-white/10"
                        rows={2}
                      />
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <Label>AI-Enhanced Bullet Points</Label>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => enhanceBullets(exp)}
                        disabled={isEnhancing === exp.id || !exp.role || !exp.description}
                        className="gap-2 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
                      >
                        {isEnhancing === exp.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Sparkles className="w-4 h-4" />
                        )}
                        Generate Bullets
                      </Button>
                    </div>
                    <Textarea
                      value={exp.bullets}
                      onChange={(e) => updateExperience(exp.id, "bullets", e.target.value)}
                      placeholder="Click 'Generate Bullets' to create AI-powered achievement statements..."
                      className="bg-white/5 border-white/10 font-mono text-sm"
                      rows={4}
                    />
                  </div>
                ))}
              </div>
              <Button variant="outline" onClick={addExperience} className="w-full mt-4 gap-2 border-white/20">
                <Plus className="w-4 h-4" />
                Add Experience
              </Button>
            </section>

            {/* Education */}
            <section className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="text-lg font-semibold mb-4">Education</h2>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div key={edu.id} className="p-4 rounded-lg bg-white/[0.02] border border-white/5">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-white/50">Education {index + 1}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeEducation(edu.id)}
                        disabled={education.length === 1}
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>School</Label>
                        <Input
                          value={edu.school}
                          onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
                          placeholder="Stanford University"
                          className="bg-white/5 border-white/10"
                        />
                      </div>
                      <div>
                        <Label>Degree</Label>
                        <Input
                          value={edu.degree}
                          onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                          placeholder="B.S. Computer Science"
                          className="bg-white/5 border-white/10"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label>Dates</Label>
                        <Input
                          value={edu.dates}
                          onChange={(e) => updateEducation(edu.id, "dates", e.target.value)}
                          placeholder="2016 - 2020"
                          className="bg-white/5 border-white/10"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" onClick={addEducation} className="w-full mt-4 gap-2 border-white/20">
                <Plus className="w-4 h-4" />
                Add Education
              </Button>
            </section>

            {/* Skills */}
            <section className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="text-lg font-semibold mb-4">Skills</h2>
              <Textarea
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="JavaScript, TypeScript, React, Node.js, Python, AWS, Docker..."
                className="bg-white/5 border-white/10"
                rows={3}
              />
            </section>
          </div>

          {/* Preview */}
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-xl bg-white text-black p-8 text-sm shadow-2xl">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold">{name || "Your Name"}</h1>
                <p className="text-gray-600">
                  {[email, phone, location].filter(Boolean).join(" • ") || "email@example.com • (555) 123-4567 • City, ST"}
                </p>
              </div>

              {summary && (
                <div className="mb-6">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2 border-b pb-1">
                    Summary
                  </h2>
                  <p className="text-gray-700">{summary}</p>
                </div>
              )}

              {experiences.some((e) => e.company || e.role) && (
                <div className="mb-6">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2 border-b pb-1">
                    Experience
                  </h2>
                  {experiences
                    .filter((e) => e.company || e.role)
                    .map((exp) => (
                      <div key={exp.id} className="mb-4">
                        <div className="flex justify-between">
                          <strong>{exp.role || "Job Title"}</strong>
                          <span className="text-gray-500">{exp.dates}</span>
                        </div>
                        <div className="text-gray-600 italic">{exp.company}</div>
                        {exp.bullets && (
                          <div className="mt-2 text-gray-700 whitespace-pre-line">{exp.bullets}</div>
                        )}
                      </div>
                    ))}
                </div>
              )}

              {education.some((e) => e.school || e.degree) && (
                <div className="mb-6">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2 border-b pb-1">
                    Education
                  </h2>
                  {education
                    .filter((e) => e.school || e.degree)
                    .map((edu) => (
                      <div key={edu.id} className="flex justify-between">
                        <div>
                          <strong>{edu.school || "School"}</strong>
                          <span className="text-gray-600"> — {edu.degree}</span>
                        </div>
                        <span className="text-gray-500">{edu.dates}</span>
                      </div>
                    ))}
                </div>
              )}

              {skills && (
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2 border-b pb-1">
                    Skills
                  </h2>
                  <p className="text-gray-700">{skills}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
