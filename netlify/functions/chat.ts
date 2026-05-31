import { GoogleGenAI } from "@google/genai";

export default async (req: Request, context: any) => {
  // Only allow POST requests
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method Not Allowed" }), {
      status: 405,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  try {
    const { message, history } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({
          error: "AI service is currently offline. Please configure your GEMINI_API_KEY in the Netlify Dashboard under Site settings > Environment variables.",
        }),
        {
          status: 503,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }

    const client = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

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

    // Include previous conversation history
    if (history && Array.isArray(history)) {
      history.slice(-15).forEach((item: any) => {
        contentsList.push({
          role: item.role === "model" ? "model" : "user",
          parts: [{ text: item.text }],
        });
      });
    }

    // Append current message
    contentsList.push({
      role: "user",
      parts: [{ text: message }],
    });

    const aiResponse = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contentsList,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const responseText =
      aiResponse.text ||
      "I was unable to formulate a response. Please try reframing your dental query.";

    return new Response(JSON.stringify({ text: responseText }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (err: any) {
    console.error("Netlify Function Error:", err);
    return new Response(
      JSON.stringify({
        error: "Failed to connect to the medical AI service. Please try again.",
        details: err?.message || String(err),
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
};
