import { DiagnosisResult } from "../services/geminiService";

export const calculateLaborTotal = (hoursStr: string, rate: number = 145) => {
  const hoursMatch = hoursStr.match(/(\d+\.?\d*)/g);
  const hours = hoursMatch ? Math.max(...hoursMatch.map(Number)) : 0;
  return hours * rate;
};

export const calculatePartsTotal = (parts: DiagnosisResult['likelyIssues'][0]['partsNeeded']) => {
  return parts.reduce((acc, p) => {
    const prices = p.estimatedCostRange.match(/(\d+\.?\d*)/g);
    if (prices && prices.length > 0) {
      return acc + (prices.reduce((s, v) => s + Number(v), 0) / prices.length);
    }
    return acc + 150; // Fallback
  }, 0);
};

export const calculateEstimatedTotal = (issue: DiagnosisResult['likelyIssues'][0], rate: number = 145) => {
  const labor = calculateLaborTotal(issue.laborEstimate.hours, rate);
  const parts = calculatePartsTotal(issue.partsNeeded);
  return labor + parts;
};
