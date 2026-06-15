import React from "react";

export default function LoadingPulse() {
  return (
    <div className="flex flex-col items-center justify-center space-y-3 py-6">
      <div className="relative flex items-center justify-center w-20 h-20">
        {/* Outer pulse circle 1 */}
        <div className="absolute inset-0 rounded-full bg-teal-500 opacity-20 animate-ping" style={{ animationDuration: '2s' }}></div>
        {/* Outer pulse circle 2 with a delay */}
        <div className="absolute inset-2 rounded-full bg-teal-400 opacity-30 animate-ping" style={{ animationDuration: '2s', animationDelay: '0.5s' }}></div>
        {/* Inner solid processing core */}
        <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-teal-600 to-teal-400 shadow-lg shadow-teal-500/30 animate-pulse">
          <svg
            className="w-6 h-6 text-white animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        </div>
      </div>
    </div>
  );
}
