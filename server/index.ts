import express, { Request, Response } from "express";
import path from "path";
import * as gemini from "./gemini";
import { TrialPersona } from "../types";

const app = express();
app.set("trust proxy", 1);
app.use(express.json({ limit: "200kb" }));

// Basic per-IP limit (per instance) to protect the API quota
const hits = new Map<string, number[]>();
app.use("/api", (req, res, next) => {
  const now = Date.now();
  const recent = (hits.get(req.ip ?? "") ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 20) return res.status(429).json({ error: "Too many requests" });
  hits.set(req.ip ?? "", [...recent, now]);
  next();
});

const route = (name: string, fields: string[], run: (body: any) => Promise<unknown>) =>
  app.post(`/api/${name}`, async (req: Request, res: Response) => {
    const body = req.body ?? {};
    if (fields.some((f) => typeof body[f] !== "string" || !body[f].trim())) {
      return res.status(400).json({ error: `Required: ${fields.join(", ")}` });
    }
    try {
      res.json({ data: await run(body) });
    } catch (error) {
      console.error(name, error);
      res.status(502).json({ error: "AI request failed" });
    }
  });

route("analyze", ["caseDetails"], (b) => gemini.analyzeCase(b.caseDetails));
route("research", ["query", "jurisdiction"], (b) => gemini.conductLegalResearch(b.query, b.jurisdiction));
route("draft", ["type", "facts", "keyPoints", "jurisdiction", "tone"], (b) =>
  gemini.generateLegalArgument(b.type, b.facts, b.keyPoints, b.jurisdiction, b.tone));
route("critique", ["context", "message"], (b) => gemini.critiqueArgument(b.context, b.message));
route("chat", ["persona", "context", "message"], async (b) => {
  if (!Object.values(TrialPersona).includes(b.persona)) throw new Error("Unknown persona");
  const history = Array.isArray(b.history) ? b.history.slice(-40) : [];
  const chat = gemini.createMockTrialSession(b.persona, b.context, history);
  return (await chat.sendMessage({ message: b.message })).text ?? "";
});

const dist = path.resolve("dist");
app.use(express.static(dist));
app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));

app.listen(Number(process.env.PORT) || 8080, () => console.log("Server ready"));
