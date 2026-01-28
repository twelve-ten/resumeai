import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { role, description, type } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "API key not configured" }, { status: 500 });
    }

    let prompt = "";
    
    if (type === "bullets") {
      prompt = `You are an expert resume writer. Transform this job description into 3-4 powerful, achievement-focused bullet points for a resume.

Role: ${role}
Description: ${description}

Rules:
- Start each bullet with a strong action verb
- Include specific metrics and numbers when possible (estimate reasonable ones if not provided)
- Focus on impact and results, not just duties
- Keep each bullet under 2 lines
- Use industry keywords for ATS optimization

Return ONLY the bullet points, one per line, starting with •`;
    } else if (type === "summary") {
      prompt = `Write a compelling 2-3 sentence professional summary for someone with this background:

${description}

Rules:
- First person implied (no "I")
- Highlight key strengths and experience
- Include years of experience if mentioned
- Make it specific, not generic
- ATS-friendly keywords

Return ONLY the summary paragraph.`;
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 500,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      console.error("Gemini API error:", error);
      return NextResponse.json({ error: "Failed to generate content" }, { status: 500 });
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      return NextResponse.json({ error: "No content generated" }, { status: 500 });
    }

    return NextResponse.json({ text, success: true });

  } catch (error) {
    console.error("Enhancement error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
