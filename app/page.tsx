import Link from "next/link";
import { Mic, Languages, ClipboardCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Header / Navbar */}
      <header className="border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-black text-teal-600 tracking-tight">Sahaya</span>
            <span className="text-xs font-semibold bg-teal-50 text-teal-700 px-2.5 py-0.5 rounded-full border border-teal-100">
              സഹായ
            </span>
          </div>
          <Link
            href="/record"
            className="text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors"
          >
            Go to App
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col justify-center max-w-5xl mx-auto px-6 py-12 md:py-20 w-full">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-6 mb-16 md:mb-24">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-[1.15]">
            Sahaya <span className="text-teal-600 font-normal block md:inline font-mono text-3xl md:text-5xl ml-1 text-teal-500">സഹായ</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed text-balance">
            Field notes for ASHA workers. Speak in Malayalam, get a structured health record.
          </p>
          <div className="pt-4">
            <Link
              href="/record"
              className="inline-flex items-center justify-center px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-full text-base font-bold shadow-lg shadow-teal-600/20 active:scale-98 transition-all hover:-translate-y-0.5"
            >
              Open app
            </Link>
          </div>
        </div>

        {/* About Strip Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-slate-200/60 pt-12 md:pt-16">
          {/* Item 1 */}
          <div className="flex flex-col items-center text-center p-6 bg-white border border-slate-100/80 shadow-sm rounded-2xl">
            <div className="p-3 rounded-2xl bg-teal-50 text-teal-600 mb-4">
              <Mic className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-800 text-lg mb-2">Voice First</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              No typing. Speak your note after every visit. Keep your focus on patients.
            </p>
          </div>

          {/* Item 2 */}
          <div className="flex flex-col items-center text-center p-6 bg-white border border-slate-100/80 shadow-sm rounded-2xl">
            <div className="p-3 rounded-2xl bg-teal-50 text-teal-600 mb-4">
              <Languages className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-800 text-lg mb-2">Malayalam</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Built for the language you already use. Speak naturally in your native tongue.
            </p>
          </div>

          {/* Item 3 */}
          <div className="flex flex-col items-center text-center p-6 bg-white border border-slate-100/80 shadow-sm rounded-2xl">
            <div className="p-3 rounded-2xl bg-teal-50 text-teal-600 mb-4">
              <ClipboardCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-800 text-lg mb-2">Structured</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Every note flagged, organised, and ready. Instantly mapped to clear health records.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white py-6 mt-12">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 font-medium">
          <p>© {new Date().getFullYear()} Sahaya Health Assistant. Kerala Health Initiatives.</p>
          <p className="mt-2 md:mt-0">Powered by Gemini 1.5 Flash</p>
        </div>
      </footer>
    </div>
  );
}
