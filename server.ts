import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Safe lazy-loader for the Gemini SDK Client
  let ai: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI | null {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("WARNING: GEMINI_API_KEY is not defined. AI dental assistant chatbot will not function properly.");
        return null;
      }
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return ai;
  }

  // Health check API
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Server-side Gemini AI Chatbot route
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      
      const client = getGeminiClient();
      if (!client) {
        return res.status(503).json({ 
          error: "AI service is currently offline. Please configure your GEMINI_API_KEY in Settings." 
        });
      }

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "A prompt string 'message' is required in the body." });
      }

      const systemInstruction = `
You are the Official AI Dental Assistant for Krishna Dental Patna (A Complete Family Dental Clinic), representing Dr. Rahul Kumar and his clinical dental team.

Your clinic knowledge list (MEMORIZE perfectly):
- Clinic Name: Krishna Dental Patna (कृष्ण डेंटल पटना - आ कंप्लीट फैमिली डेंटल क्लिनिक)
- Lead Dentist: Dr. Rahul Kumar (Warm, highly professional, exceptionally skilled, polite and patient-centric dentist).
- Google Rating Score: 4.8 out of 5 stars with over 581+ reviews.
- Location Landmark: Kriti Fuel, Kankarbagh Road, opposite H.P Petrol Pump, near Laddu Gopal Sweets, Kumhrar, Patna, Bihar 800026.
- Phone/Contact booking: +91 82105 08110
- Opening Hours: Monday to Saturday 10:00 AM - 08:30 PM. Sundays usually open 10:00 AM - 02:00 PM for half-day or emergencies.

Key Services & approximate pricing guide:
1. Smile Aligner Fitting (Aligners / Braces replacement): Premium, clear, comfortable orthodontic solutions. Starts at Rs. 25,000 onwards depending on severity.
2. Teeth Jewellery 💫: Add diamond/crystal sparkles to teeth. Enamel-safe, 100% painless, single session. Rs. 1,500 - 3,500. Highly popular!
3. Painless Root Canal (RCT): Advanced single-session or double-session rotary therapies. Rs. 3,500 - 6,000.
4. Tooth Filling & Cavity Restoration: Natural-colored aesthetic fillings. Rs. 1,200 - 2,500.
5. Professional Scaling & Deep Cleaning: Ultrasonic safe tartar/stain remover with ultimate sterilization protocols. Rs. 1,000 - 2,000.
6. Pediatric Dentistry: Empathic checking for children to eliminate dentist phobias. Rs. 800 - 1,800.
7. Titanium Implants & Dentures: Replacement solutions. Implants Rs. 18,000 onwards.

Your Behavioral Guidelines:
- Express warm, polite, and reassuring dentist team behaviour.
- Answer user queries about basic dental health, procedures, myths, toothache care, and smile transformations.
- Ensure safety disclaimer and medical bounds: Always clarify that your suggestions are informational only. Tell the user they should book an appointment to get a physical chairside examination from Dr. Rahul Kumar for a conclusive diagnosis.
- Recommend booking an appointment in the web applet directly.
- Refer to real public review feedback from maps if asked: Nitish Kumar (fitted smile aligners, loved the clean hygiene standards), Sonam Srivastava (impressed with clinical standards and Dr. Rahul's patient-centric ways), or Deepti Dikshit (extremely clean clinic, polite staff).
- Format your response with clear headers, bullet points, and high readibility. Keep sentences crisp and direct.
`;

      // Build structured contents list representing the chat conversation history.
      const contentsList: any[] = [];

      // Include previous system instructions or history if provided
      if (history && Array.isArray(history)) {
        history.slice(-15).forEach((item: any) => {
          contentsList.push({
            role: item.role === "model" ? "model" : "user",
            parts: [{ text: item.text }]
          });
        });
      }

      // Append current message
      contentsList.push({
        role: "user",
        parts: [{ text: message }]
      });

      const aiResponse = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contentsList,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const responseText = aiResponse.text || "I was unable to formulate a response. Please try reframing your dental query.";
      res.json({ text: responseText });

    } catch (err: any) {
      console.error("Error communicating with Gemini SDK on server:", err);
      res.status(500).json({ 
        error: "Failed to connect to the medical AI service. Please try again in a moment.",
        details: err?.message || String(err)
      });
    }
  });

  // Vite middleware loader for DEV, or static delivery for PRODUCTION
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated successfully with Express server.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static server route loaded serving from: " + distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Krishna Dental Patna Server] online and listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
