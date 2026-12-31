// Browser client. Gemini calls run on the server, so no API key ships to the browser.
import { CaseAnalysisResult, ResearchResult, TrialPersona, Jurisdiction } from "../types";

async function post<T>(name: string, body: object): Promise<T> {
  const res = await fetch(`/api/${name}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return (await res.json()).data as T;
}

export const analyzeCase = (caseDetails: string) =>
  post<CaseAnalysisResult>("analyze", { caseDetails });

export const conductLegalResearch = (query: string, jurisdiction: Jurisdiction) =>
  post<ResearchResult>("research", { query, jurisdiction });

export const generateLegalArgument = (type: string, facts: string, keyPoints: string, jurisdiction: string, tone: string) =>
  post<string>("draft", { type, facts, keyPoints, jurisdiction, tone });

export const critiqueArgument = (context: string, message: string) =>
  post<string>("critique", { context, message }).catch(() => "Analysis unavailable.");

export const createMockTrialSession = (persona: TrialPersona, context: string) => {
  const history: { role: "user" | "model"; parts: { text: string }[] }[] = [];
  return {
    sendMessage: async ({ message }: { message: string }) => {
      const text = await post<string>("chat", { persona, context, message, history });
      history.push({ role: "user", parts: [{ text: message }] }, { role: "model", parts: [{ text }] });
      return { text };
    },
  };
};

export type MockTrialSession = ReturnType<typeof createMockTrialSession>;
