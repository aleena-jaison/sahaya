"use client";

import React, { useState, useEffect } from "react";
import { Mic, Square, AlertCircle } from "lucide-react";
import { isSupported, startRecording, stopRecording } from "@/lib/speech";
import { HealthNote } from "@/types/health-note";
import LoadingPulse from "./LoadingPulse";

type RecorderState = "idle" | "recording" | "processing";

interface VoiceRecorderProps {
  onNoteReady: (note: HealthNote) => void;
  isSecondary?: boolean; // Smaller styling when shown below a note
}

export default function VoiceRecorder({ onNoteReady, isSecondary = false }: VoiceRecorderProps) {
  const [state, setState] = useState<RecorderState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [browserSupported, setBrowserSupported] = useState<boolean>(true);

  useEffect(() => {
    setBrowserSupported(isSupported());
  }, []);

  const handleStartRecording = async () => {
    setError(null);
    setState("recording");

    try {
      const transcript = await startRecording();
      await processTranscript(transcript);
    } catch (err: unknown) {
      console.error("Recording error:", err);
      const errMsg = err instanceof Error ? err.message : "";
      // Friendly messages for common SpeechRecognition errors
      let friendlyMessage = "Failed to capture audio. Please try again.";
      if (errMsg.includes("not-allowed")) {
        friendlyMessage = "Microphone access denied. Please check permission settings.";
      } else if (errMsg.includes("no-speech")) {
        friendlyMessage = "No speech detected. Please speak clearly in Malayalam.";
      } else if (errMsg) {
        friendlyMessage = errMsg;
      }
      setError(friendlyMessage);
      setState("idle");
    }
  };

  const handleStopRecording = () => {
    stopRecording();
    // Setting state to processing will be handled by the promise resolving in startRecording
  };

  const processTranscript = async (transcript: string) => {
    setState("processing");
    try {
      const res = await fetch("/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to structure field note.");
      }

      const note: HealthNote = await res.json();
      onNoteReady(note);
      setState("idle");
    } catch (err: unknown) {
      console.error("API error:", err);
      const errMsg = err instanceof Error ? err.message : "Error processing the note. Please try speaking again.";
      setError(errMsg);
      setState("idle");
    }
  };

  if (!browserSupported) {
    return (
      <div className="flex flex-col items-center justify-center p-6 bg-red-50 border border-red-100 rounded-2xl max-w-md mx-auto text-center">
        <AlertCircle className="w-8 h-8 text-red-500 mb-2" />
        <h3 className="text-sm font-semibold text-red-800">Browser Not Supported</h3>
        <p className="text-xs text-red-600 mt-1 leading-relaxed">
          Sahaya uses standard web speech recognition. Please open this app in Google Chrome, Safari, or Microsoft Edge on your mobile or desktop device to use voice recording.
        </p>
      </div>
    );
  }

  // Secondary layout: smaller, fits nicely underneath the primary card
  if (isSecondary) {
    return (
      <div className="w-full max-w-lg mx-auto flex flex-col items-center py-4 px-6 bg-white/80 backdrop-blur-md border border-teal-50 shadow-sm rounded-2xl transition-all duration-300">
        {state === "idle" && (
          <div className="flex items-center justify-between w-full">
            <span className="text-sm font-medium text-slate-600">Speak another field note</span>
            <button
              onClick={handleStartRecording}
              className="flex items-center justify-center space-x-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-full text-sm font-semibold shadow-md shadow-teal-600/20 active:scale-95 transition-all"
            >
              <Mic className="w-4 h-4" />
              <span>Record</span>
            </button>
          </div>
        )}

        {state === "recording" && (
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center space-x-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <span className="text-sm font-semibold text-red-500 animate-pulse">Listening... (Malayalam)</span>
            </div>
            <button
              onClick={handleStopRecording}
              className="flex items-center justify-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full text-sm font-semibold shadow-md shadow-red-600/20 active:scale-95 transition-all"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>Stop</span>
            </button>
          </div>
        )}

        {state === "processing" && (
          <div className="flex items-center justify-between w-full">
            <span className="text-sm font-medium text-teal-600 animate-pulse">Creating structured health record...</span>
            <div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {error && (
          <div className="mt-3 text-xs text-red-500 flex items-start space-x-1 w-full bg-red-50/50 p-2.5 rounded-lg border border-red-100/50 animate-fadeIn">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <span className="leading-tight font-medium">{error}</span>
          </div>
        )}
      </div>
    );
  }

  // Primary layout: large centered recording button
  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center justify-center text-center p-8 bg-white border border-teal-50/50 shadow-xl shadow-teal-900/5 rounded-3xl transition-all duration-300">
      {state === "idle" && (
        <div className="flex flex-col items-center">
          <button
            onClick={handleStartRecording}
            className="group relative flex items-center justify-center w-28 h-28 rounded-full bg-gradient-to-tr from-teal-600 to-teal-500 text-white shadow-xl shadow-teal-600/30 hover:shadow-teal-600/40 active:scale-95 transition-all duration-200"
            aria-label="Start recording health note"
          >
            {/* Pulsing glow background on hover */}
            <span className="absolute inset-0 rounded-full bg-teal-500 opacity-0 group-hover:scale-110 group-hover:opacity-10 transition-all duration-300"></span>
            <Mic className="w-10 h-10 transition-transform duration-300 group-hover:scale-105" />
          </button>
          <span className="mt-4 font-semibold text-slate-800 tracking-wide text-base">Tap to record</span>
          <span className="mt-1.5 text-xs text-slate-400 font-medium">Speak in Malayalam after tapping</span>
        </div>
      )}

      {state === "recording" && (
        <div className="flex flex-col items-center">
          <div className="relative flex items-center justify-center w-28 h-28">
            {/* Outer red pulsing wave */}
            <div className="absolute inset-0 rounded-full bg-red-500 opacity-20 animate-ping"></div>
            {/* Inner red pulsing wave */}
            <div className="absolute inset-2 rounded-full bg-red-400 opacity-30 animate-pulse" style={{ animationDuration: "1s" }}></div>
            {/* Stop button container */}
            <button
              onClick={handleStopRecording}
              className="relative flex items-center justify-center w-20 h-20 rounded-full bg-red-600 text-white shadow-lg active:scale-95 hover:bg-red-700 transition-all duration-200"
              aria-label="Stop recording health note"
            >
              <Square className="w-8 h-8 fill-current" />
            </button>
          </div>
          <span className="mt-4 font-semibold text-red-600 animate-pulse tracking-wide text-base">Listening...</span>
          <span className="mt-1.5 text-xs text-slate-400 font-medium">Tap square or pause speaking to extract</span>
        </div>
      )}

      {state === "processing" && (
        <div className="flex flex-col items-center">
          <LoadingPulse />
          <span className="mt-3 font-semibold text-teal-600 tracking-wide text-base">Processing note...</span>
          <span className="mt-1 text-xs text-slate-400 font-medium">Extracting structured details via Gemini AI</span>
        </div>
      )}

      {error && (
        <div className="mt-6 text-sm text-red-600 flex items-start space-x-2 bg-red-50/70 p-3 rounded-xl border border-red-100 w-full animate-fadeIn">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <span className="leading-tight text-left font-medium text-xs">{error}</span>
        </div>
      )}
    </div>
  );
}
