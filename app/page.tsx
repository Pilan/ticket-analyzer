"use client";

import { useState } from "react";
import AnalyzeForm from "@/components/AnalyzeForm";
import ResultSection from "@/components/ResultSection";
import { AnalysisResult } from "@/types";

export default function Home() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100">
      <div className="mx-auto max-w-3xl px-4 py-12 space-y-10">
        {/* Header */}
        <header className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
            Powered by Claude
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white">
            Ticket Analyzer
          </h1>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Paste a feature request or Jira ticket and get back an improved spec,
            edge cases, risks, test cases, and an estimation — instantly.
          </p>
        </header>

        {/* Form */}
        <AnalyzeForm
          onResult={setResult}
          onError={setError}
          onLoading={setIsLoading}
        />

        {/* Error message */}
        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Loading skeleton */}
        {isLoading && !result && (
          <div className="space-y-4 animate-pulse">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-700 bg-slate-800/50 p-5 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-slate-700" />
                  <div className="h-4 w-32 rounded bg-slate-700" />
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-full rounded bg-slate-700" />
                  <div className="h-3 w-4/5 rounded bg-slate-700" />
                  <div className="h-3 w-3/5 rounded bg-slate-700" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Results */}
        {result && !isLoading && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-1">
              <div className="h-px flex-1 bg-slate-700" />
              <span className="text-xs text-slate-500 font-medium">Analysis Result</span>
              <div className="h-px flex-1 bg-slate-700" />
            </div>

            <ResultSection
              title="Improved Specification"
              icon="📋"
              content={result.improvedSpec}
              accentColor="indigo"
            />
            <ResultSection
              title="Edge Cases"
              icon="⚠️"
              content={result.edgeCases}
              accentColor="amber"
            />
            <ResultSection
              title="Risks"
              icon="🔴"
              content={result.risks}
              accentColor="red"
            />
            <ResultSection
              title="Test Cases"
              icon="✅"
              content={result.testCases}
              accentColor="green"
            />

            {/* Estimation card */}
            <section className="rounded-xl border border-purple-500/40 bg-slate-800/50 p-5 space-y-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-lg text-purple-400">
                  📊
                </span>
                <h2 className="text-base font-semibold text-slate-100">Estimation</h2>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-slate-700/50 p-3 text-center">
                  <div className="text-xs text-slate-400 mb-1">Complexity</div>
                  <div
                    className={`text-sm font-semibold ${
                      result.estimation.complexity === "Low"
                        ? "text-green-400"
                        : result.estimation.complexity === "Medium"
                        ? "text-amber-400"
                        : "text-red-400"
                    }`}
                  >
                    {result.estimation.complexity}
                  </div>
                </div>
                <div className="rounded-lg bg-slate-700/50 p-3 text-center">
                  <div className="text-xs text-slate-400 mb-1">Story Points</div>
                  <div className="text-sm font-semibold text-purple-400">
                    {result.estimation.storyPoints}
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1 rounded-lg bg-slate-700/50 p-3">
                  <div className="text-xs text-slate-400 mb-1">Notes</div>
                  <div className="text-xs text-slate-300 leading-relaxed">
                    {result.estimation.notes}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
