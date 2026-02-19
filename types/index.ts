export interface AnalysisResult {
  improvedSpec: string;
  edgeCases: string[];
  risks: string[];
  testCases: string[];
  estimation: {
    complexity: "Low" | "Medium" | "High";
    storyPoints: string;
    notes: string;
  };
}
