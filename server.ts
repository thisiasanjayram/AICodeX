import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Server-side Gemini API Route
  app.post("/api/gemini/generate", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        return res.status(400).json({
          error: "API_KEY_MISSING",
          message: "Gemini API key is not configured. Please add your GEMINI_API_KEY in the Secrets panel."
        });
      }

      const { prompt, language = "Python" } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      // Lazy initialization of GoogleGenAI client with 'aistudio-build' User-Agent for telemetry
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const systemInstruction = `You are the backend engine for a Futuristic AI Code Assistant. 
Analyze the user's programming question/prompt: "${prompt}" and generate a highly polished response in JSON format.
Ensure the code is extremely clean, correctly commented, and optimized.
For the conversions, write high-quality functional translations of the code.
For the buggyCode, write a version of the solution that has a subtle but clear logical bug, and explain it so the user can 'debug' it in the UI.
For the unitTests, write a clear testing suite block.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Generate a solution for: "${prompt}" with language preference "${language}".`,
        config: {
          systemInstruction,
          temperature: 0.2,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            required: ["code", "explanation", "timeComplexity", "spaceComplexity", "complexityExplanation", "buggyCode", "bugExplanation", "bugFix", "optimizedCode", "optimizationExplanation", "unitTests", "conversions"],
            properties: {
              code: { type: Type.STRING, description: "The primary implementation code (usually in the requested language)." },
              explanation: { type: Type.STRING, description: "Step-by-step logic explanation with formatting." },
              timeComplexity: { type: Type.STRING, description: "Time complexity notation, e.g., O(N log N) or O(1)" },
              spaceComplexity: { type: Type.STRING, description: "Space complexity notation, e.g., O(N) or O(1)" },
              complexityExplanation: { type: Type.STRING, description: "Brief explanation of the complexities." },
              buggyCode: { type: Type.STRING, description: "A slightly broken version of the code containing exactly one clear, educational bug." },
              bugExplanation: { type: Type.STRING, description: "Detailed explanation of what the bug is, why it occurs, and how to fix it." },
              bugFix: { type: Type.STRING, description: "The corrected snippet or a single-line correction that resolves the bug." },
              optimizedCode: { type: Type.STRING, description: "An optimized version of the code (e.g., iterative instead of recursive, or with better caching)." },
              optimizationExplanation: { type: Type.STRING, description: "Explanation of how this optimized version is better." },
              unitTests: { type: Type.STRING, description: "A clean set of unit tests or test assertions checking various cases (success, boundary, empty)." },
              conversions: {
                type: Type.OBJECT,
                required: ["python", "java", "cpp", "javascript", "html_css"],
                properties: {
                  python: { type: Type.STRING, description: "The equivalent implementation in Python." },
                  java: { type: Type.STRING, description: "The equivalent implementation in Java." },
                  cpp: { type: Type.STRING, description: "The equivalent implementation in C++." },
                  javascript: { type: Type.STRING, description: "The equivalent implementation in JavaScript." },
                  html_css: { type: Type.STRING, description: "A relevant visual representation or interface using HTML and inline CSS classes if applicable, or a neat HTML/CSS structure that presents the results." }
                }
              }
            }
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No text response from Gemini");
      }

      const resultData = JSON.parse(responseText.trim());
      res.json(resultData);

    } catch (error: any) {
      console.error("Gemini route error:", error);
      res.status(500).json({
        error: "SERVER_ERROR",
        message: error.message || "An error occurred while generating code."
      });
    }
  });

  // Serve static assets or mount Vite dev middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
