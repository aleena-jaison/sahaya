import { GoogleGenerativeAI } from "@google/generative-ai";
import { HealthNote } from "@/types/health-note";
import { buildPrompt } from "@/content/prompts";

// Initialize the Gemini API client
const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export async function extractHealthNote(transcript: string): Promise<HealthNote> {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in the environment variables.");
  }

  // Use gemini-1.5-flash as requested
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    // We request JSON output from the model to guarantee structure
    generationConfig: {
      responseMimeType: "application/json",
    },
  });

  const prompt = buildPrompt(transcript);

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();

    // Secondary fallback cleanup in case markdown blocks are present
    if (text.startsWith("```")) {
      text = text.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
    }

    const parsed = JSON.parse(text);

    // Validate structure and fill in defaults if missing
    const healthNote: HealthNote = {
      patientDescription: parsed.patientDescription || "No patient description provided",
      symptoms: Array.isArray(parsed.symptoms) ? parsed.symptoms : [],
      flagLevel: (parsed.flagLevel === "urgent" || parsed.flagLevel === "monitor" || parsed.flagLevel === "routine")
        ? parsed.flagLevel
        : "routine",
      suggestedAction: parsed.suggestedAction || "No action suggested",
      rawTranscript: parsed.rawTranscript || transcript,
      createdAt: parsed.createdAt || new Date().toISOString(),
    };

    return healthNote;
  } catch (error) {
    console.error("Error calling Gemini API / parsing response:", error);
    throw error;
  }
}
