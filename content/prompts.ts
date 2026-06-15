export function buildPrompt(transcript: string): string {
  return `You are a medical note structuring assistant for ASHA (Accredited Social Health Activist) workers in Kerala, India. 

The worker has just spoken a field note in Malayalam after visiting a household. Your job is to extract structured information from this note.

Transcript: "${transcript}"

Return ONLY a valid JSON object with this exact shape — no markdown code blocks, no explanation, no extra text:

{
  "patientDescription": "brief description of the patient",
  "symptoms": ["symptom 1", "symptom 2"],
  "flagLevel": "urgent" | "monitor" | "routine",
  "suggestedAction": "one clear recommended action in English",
  "rawTranscript": "${transcript}",
  "createdAt": "ISO timestamp"
}

Flag level rules:
- urgent: needs medical attention within 24-48 hours, referral needed
- monitor: watch and follow up within a week
- routine: standard check, no immediate concern

Translate symptoms to English in the output even if the transcript is in Malayalam. Keep suggestedAction practical and specific.`;
}
