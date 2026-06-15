import { NextRequest, NextResponse } from "next/server";
import { extractHealthNote } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { transcript } = body;

    if (!transcript || typeof transcript !== "string" || !transcript.trim()) {
      return NextResponse.json(
        { error: "Transcript is missing or invalid in the request body." },
        { status: 400 }
      );
    }

    const healthNote = await extractHealthNote(transcript);
    return NextResponse.json(healthNote);
  } catch (error: unknown) {
    console.error("Error in POST /api/extract:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to process the transcript.";
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
