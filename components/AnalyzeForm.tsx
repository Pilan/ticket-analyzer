"use client";

import { useState } from "react";
import { AnalysisResult } from "@/types";

interface AnalyzeFormProps {
  onResult: (result: AnalysisResult) => void;
  onError: (error: string) => void;
  onLoading: (loading: boolean) => void;
}

export default function AnalyzeForm({
  onResult,
  onError,
  onLoading,
}: AnalyzeFormProps) {
  const [ticket, setTicket] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!ticket.trim()) {
      onError("Please enter a ticket or feature request.");
      return;
    }

    setIsLoading(true);
    onLoading(true);
    onError("");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticket }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed.");
      }

      onResult(data as AnalysisResult);
    } catch (err) {
      onError(err instanceof Error ? err.message : "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
      onLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      <textarea
        value={ticket}
        onChange={(e) => setTicket(e.target.value)}
        placeholder={`Paste your feature request or Jira ticket here...\n\nExample:\n"As a user, I want to log in with Google so that I can access my account without creating a new password."`}
        disabled={isLoading}
        className="w-full min-h-[200px] rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:opacity-50 resize-y transition"
      />
      <button
        type="submit"
        disabled={isLoading || !ticket.trim()}
        className="w-full rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin h-4 w-4 text-white"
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
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Analyzing...
          </>
        ) : (
          "Analyze Ticket"
        )}
      </button>
    </form>
  );
}
