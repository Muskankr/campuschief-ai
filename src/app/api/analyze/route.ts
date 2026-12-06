
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash",
];

async function generateWithRetry(
  model: string,
  prompt: string,
  apiKey: string
) {
  let lastError = "Gemini is temporarily unavailable.";

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: prompt }],
              },
            ],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: "application/json",
              maxOutputTokens: 2048,
            },
          }),
          signal: AbortSignal.timeout(45000),
        }
      );

      const data = await response.json();

      if (response.ok) {
        return { ok: true, data, error: "" };
      }

      lastError = data.error?.message || "Gemini request failed.";

      const temporary =
        [429, 500, 502, 503, 504].includes(response.status);

      if (!temporary) {
        return { ok: false, data: null, error: lastError };
      }
    } catch (error) {
      lastError =
        error instanceof Error ? error.message : "Network error.";
    }

    if (attempt === 0) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }
  }

  return { ok: false, data: null, error: lastError };
}

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (
      !text ||
      typeof text !== "string" ||
      text.trim().length < 20
    ) {
      return NextResponse.json(
        { error: "Please provide at least 20 characters of source text." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is not configured." },
        { status: 503 }
      );
    }

    const prompt = `
You are CampusChief AI, a student personal chief-of-staff system.

Analyze the original document using four stages:

1. INTAKE: Identify document type and purpose.
2. ANALYSIS: Extract facts, requirements and deadlines.
3. PLANNING: Generate useful tasks based only on the source.
4. VERIFICATION: Compare extracted facts with the original.

Never invent information.
Never infer missing deadlines.
Every extracted fact must include an exact supporting excerpt.
Mark a fact verified only when its evidence supports it.
Identify missing information as uncertain.

Return ONLY valid JSON in this structure:

{
  "document_type": "string",
  "summary": "string",
  "extracted_facts": [
    {
      "field": "string",
      "value": "string",
      "evidence": "exact source excerpt",
      "verified": true
    }
  ],
  "requirements": ["string"],
  "uncertainties": ["string"],
  "tasks": [
    {
      "title": "string",
      "description": "string",
      "priority": "High",
      "due_date": null
    }
  ],
  "verification_status": "Verified or Needs Review",
  "confidence": 0.9
}

Priority must be High, Medium or Low.
Confidence must be between 0 and 1.
Use null for missing due dates.
Do not generate unrelated tasks.

ORIGINAL DOCUMENT:

${text}
`;

    let result = null;
    let usedModel = "";

    for (const model of MODELS) {
      const attempt = await generateWithRetry(model, prompt, apiKey);

      if (attempt.ok) {
        result = attempt.data;
        usedModel = model;
        break;
      }

      console.error(`${model} failed:`, attempt.error);

      // Do not retry alternate models for invalid credentials
      // or invalid request configuration.
      if (
        attempt.error.toLowerCase().includes("api key") ||
        attempt.error.toLowerCase().includes("permission")
      ) {
        break;
      }
    }

    if (!result) {
      return NextResponse.json(
        {
          error:
            "Gemini is experiencing high demand. Please retry shortly or use the sample demonstration.",
        },
        { status: 503 }
      );
    }

    const generatedText =
      result.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part.text || "")
        .join("");

    if (!generatedText) {
      throw new Error("Gemini returned an empty response.");
    }

    const analysis = JSON.parse(generatedText);

    if (
      typeof analysis.document_type !== "string" ||
      typeof analysis.summary !== "string" ||
      !Array.isArray(analysis.extracted_facts) ||
      !Array.isArray(analysis.tasks) ||
      !Array.isArray(analysis.requirements) ||
      !Array.isArray(analysis.uncertainties) ||
      typeof analysis.confidence !== "number"
    ) {
      throw new Error("Invalid AI response structure.");
    }

    return NextResponse.json({
      analysis,
      model: usedModel,
      mode: "live",
    });
  } catch (error) {
    console.error("CampusChief API error:", error);

    return NextResponse.json(
      { error: "Analysis failed. Please try again." },
      { status: 500 }
    );
  }
}