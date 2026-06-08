import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Increase payload limit for potential large resume documents
app.use(express.json({ limit: "15mb" }));

// Express v4/v5 health route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Resume analysis API endpoint
app.post("/api/resume/analyze", async (req, res) => {
  try {
    const { resumeText } = req.body;
    if (!resumeText || !resumeText.trim()) {
      return res.status(405).json({ error: "Missing or empty resume content text." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ 
        error: "GEMINI_API_KEY is not configured on the server. Please define it in your Settings > Secrets.",
        isConfigError: true
      });
    }

    // Initialize full-stack GenAI client with required developer metadata headers
    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });

    const promptText = `Analyze the student or alumni resume content provided below and recommend:
1. The most suitable aligned target industry/career role title (e.g., Frontend Specialist, SDE Intern, ML Engineer, VLSI Analyst).
2. A brief, professional, motivating reason (2-3 sentences max) based on the resume elements.
3. A list of 4-6 identified core technical key skill keywords tags parsed from the resume text.
4. A set of 3 concrete, constructive, and unique resume improvement structural recommendations (e.g., using Google X-Y-Z formula, detailing databases, adding project links). Keep them practical.
5. Three aspirational real-world current job/role openings fits that this candidate should search for (e.g., "Full Stack Web SDE @ high-growth startups").

Resume text content:
${resumeText}`;

    // Use current recommended basic text agent model
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            role: { 
              type: Type.STRING, 
              description: "Aligned professional role/title." 
            },
            reason: { 
              type: Type.STRING, 
              description: "Direct justification as to why this profile fits the aligned role." 
            },
            skills: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Identified domain technical skills parsed from content."
            },
            recommendations: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Constructive feedback and checklist comments on formatting or structural improvements." 
            },
            jobRecommendations: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Aligned standard job posts or entry positions to look out for." 
            }
          },
          required: ["role", "reason", "skills", "recommendations", "jobRecommendations"]
        }
      }
    });

    const replyText = response.text;
    if (!replyText) {
      throw new Error("No response returned from the Gemini services.");
    }

    const payload = JSON.parse(replyText);
    return res.json(payload);

  } catch (error: any) {
    console.error("Server-side Gemini SDK execution error:", error);
    
    // Check if error is related to API key limits or quota
    const errorMsg = error?.message || "";
    const isQuotaError = errorMsg.toLowerCase().includes("quota") || 
                         errorMsg.toLowerCase().includes("limit") || 
                         errorMsg.toLowerCase().includes("429") ||
                         errorMsg.toLowerCase().includes("exhausted");

    return res.status(502).json({
      error: isQuotaError 
        ? "The shared AI API request limit is currently exhausted. Standard high-fidelity local sandbox contingency is deployed below."
        : "An unexpected error occurred during profile modeling. Utilizing localized sandbox parser.",
      details: errorMsg,
      isQuotaExceeded: isQuotaError
    });
  }
});

// Vite middleware flow setup
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Support wildcard SPA routes
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Campus Connect] server active on port ${PORT}`);
  });
}

setupVite();
