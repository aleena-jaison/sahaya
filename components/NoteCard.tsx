"use client";

import React, { useState } from "react";
import { HealthNote, FlagLevel } from "@/types/health-note";
import { ChevronDown, ChevronUp, User, Activity, AlertCircle, FileText, Calendar } from "lucide-react";

interface NoteCardProps {
  note: HealthNote;
}

export default function NoteCard({ note }: NoteCardProps) {
  const [showTranscript, setShowTranscript] = useState(false);

  const getFlagBadge = (level: FlagLevel) => {
    switch (level) {
      case "urgent":
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-red-500 text-white shadow-sm shadow-red-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse mr-1.5"></span>
            Urgent
          </span>
        );
      case "monitor":
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-200">
            Monitor
          </span>
        );
      case "routine":
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-900 border border-green-200">
            Routine
          </span>
        );
      default:
        return null;
    }
  };

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white border border-slate-100 shadow-md hover:shadow-lg rounded-2xl p-6 transition-all duration-200 animate-fadeIn">
      {/* Top Bar with Badge & Date */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
        <div className="flex items-center space-x-2 text-slate-400 text-xs">
          <Calendar className="w-4 h-4 text-slate-400" />
          <span>{formatDate(note.createdAt)}</span>
        </div>
        {getFlagBadge(note.flagLevel)}
      </div>

      <div className="space-y-5">
        {/* Patient Section */}
        <div className="flex items-start space-x-3">
          <div className="mt-0.5 p-1.5 rounded-lg bg-teal-50 text-teal-600">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-0.5">Patient</h4>
            <p className="text-slate-800 text-sm font-medium leading-relaxed">
              {note.patientDescription}
            </p>
          </div>
        </div>

        {/* Symptoms Section */}
        <div className="flex items-start space-x-3">
          <div className="mt-0.5 p-1.5 rounded-lg bg-teal-50 text-teal-600">
            <Activity className="w-4 h-4" />
          </div>
          <div className="w-full">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Symptoms</h4>
            {note.symptoms.length > 0 ? (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                {note.symptoms.map((symptom, i) => (
                  <li key={i} className="flex items-center space-x-2 text-slate-700 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0"></span>
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-slate-500 text-sm italic">No symptoms reported</p>
            )}
          </div>
        </div>

        {/* Suggested Action - Prominent */}
        <div className="bg-teal-50/50 border-l-4 border-teal-600 p-4 rounded-r-xl rounded-l-sm">
          <div className="flex items-start space-x-3">
            <div className="p-1 rounded-lg text-teal-700 mt-0.5">
              <AlertCircle className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800/70 mb-0.5">Suggested Action</h4>
              <p className="text-teal-950 text-base font-semibold leading-snug">
                {note.suggestedAction}
              </p>
            </div>
          </div>
        </div>

        {/* Collapsible Malayalam Transcript */}
        <div className="border-t border-slate-100 pt-4 mt-2">
          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className="flex items-center space-x-2 text-slate-500 hover:text-slate-700 text-xs font-semibold transition-colors duration-150"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{showTranscript ? "Hide original transcript" : "Show original transcript"}</span>
            {showTranscript ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {showTranscript && (
            <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600 font-mono whitespace-pre-wrap leading-relaxed">
              {note.rawTranscript}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
