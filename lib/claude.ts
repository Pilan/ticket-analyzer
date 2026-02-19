import Anthropic from "@anthropic-ai/sdk";
import { AnalysisResult } from "@/types";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `Du är en senior produktägare och tech lead. Analysera given feature request/ticket och returnera ENBART ett JSON-objekt (ingen extra text, inga kodblock, inga förklaringar) med exakt dessa nycklar:

{
  "improvedSpec": "En förbättrad och tydligare kravspecifikation (string)",
  "edgeCases": ["Edge case 1", "Edge case 2"],
  "risks": ["Risk 1", "Risk 2"],
  "testCases": ["Testfall 1", "Testfall 2"],
  "estimation": {
    "complexity": "Low" | "Medium" | "High",
    "storyPoints": "t.ex. 3, 5, 8",
    "notes": "Motivering till estimeringen"
  }
}

Regler:
- Returnera ENBART giltig JSON, inget annat
- Svara på samma språk som inputen (svenska om input är svenska, engelska om input är engelska, etc.)
- Var konkret och handlingsbar i alla svar
- edgeCases, risks och testCases ska vara listor med minst 3 punkter var`;

export async function analyzeTicket(input: string): Promise<AnalysisResult> {
  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 2048,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `Analysera denna feature request/ticket:\n\n${input}`,
      },
    ],
  });

  const textContent = message.content.find((block) => block.type === "text");
  if (!textContent || textContent.type !== "text") {
    throw new Error("No text response from Claude");
  }

  const raw = textContent.text.trim();
  // Strip markdown code fences if present
  const jsonStr = raw.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");

  const result = JSON.parse(jsonStr) as AnalysisResult;
  return result;
}
