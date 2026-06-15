export type FlagLevel = "urgent" | "monitor" | "routine"

export type HealthNote = {
  patientDescription: string
  symptoms: string[]
  flagLevel: FlagLevel
  suggestedAction: string
  rawTranscript: string
  createdAt: string
}
