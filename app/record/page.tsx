"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, History } from "lucide-react";
import VoiceRecorder from "@/components/VoiceRecorder";
import NoteCard from "@/components/NoteCard";
import { HealthNote } from "@/types/health-note";

export default function RecordPage() {
  const [notes, setNotes] = useState<HealthNote[]>([]);

  const handleNoteReady = (newNote: HealthNote) => {
    // Add the new note to the front of the list
    setNotes((prevNotes) => [newNote, ...prevNotes]);
  };

  const handleReset = () => {
    setNotes([]);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <header className="border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center space-x-1 text-slate-500 hover:text-slate-800 transition-colors text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <div className="flex items-center space-x-2">
            <span className="text-base font-black text-teal-600 tracking-tight">Sahaya Portal</span>
          </div>
          <div className="w-14"></div> {/* Spacer to balance home link */}
        </div>
      </header>

      {/* Main Dashboard Area */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-8 flex flex-col">
        {notes.length === 0 ? (
          // Empty State Layout: Centered horizontally and vertically
          <div className="flex-1 flex flex-col items-center justify-center py-12 md:py-24">
            <div className="text-center mb-8 space-y-2">
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Sahaya</h1>
              <p className="text-slate-500 text-sm font-medium">Speak your field note</p>
            </div>
            <VoiceRecorder onNoteReady={handleNoteReady} />
          </div>
        ) : (
          // Populated State Layout: Stacked dashboard
          <div className="space-y-6 animate-fadeIn">
            {/* Notes List Action Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-bold text-slate-900">Recorded Notes</h2>
                <span className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold bg-teal-50 text-teal-700 border border-teal-100 rounded-md">
                  {notes.length}
                </span>
              </div>
              <button
                onClick={handleReset}
                className="flex items-center space-x-1 px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-700 text-xs font-bold rounded-lg border border-teal-100 transition-all active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Note</span>
              </button>
            </div>

            {/* Most Recent Note Card */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Latest Record
              </span>
              <NoteCard note={notes[0]} />
            </div>

            {/* Inline Secondary Voice Recorder */}
            <div className="py-2">
              <VoiceRecorder onNoteReady={handleNoteReady} isSecondary={true} />
            </div>

            {/* Past Notes List */}
            {notes.length > 1 && (
              <div className="space-y-3 pt-4 border-t border-slate-200/60">
                <div className="flex items-center space-x-1.5 text-slate-400 text-xs font-bold uppercase tracking-wider">
                  <History className="w-4 h-4" />
                  <span>Past Records ({notes.length - 1})</span>
                </div>
                <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                  {notes.slice(1).map((note, index) => (
                    <NoteCard key={index} note={note} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
