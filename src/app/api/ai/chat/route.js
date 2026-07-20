import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { message, pathname } = await request.json();

    const systemPrompt = `You are the IntelliTrip AI Travel Assistant. You are friendly, concise, and helpful. 
Respond in the context of the IntelliTrip application.

IntelliTrip Key Features:
1. Agentic Memory: Remembers user preferences (dietary, hotel style, activity level, budget cap) for all future trips.
2. Dynamic Budget Optimization: Automatically allocates and balances a user-set budget cap between lodging, dining, transit, and activities.
3. Smart Itinerary Generator: Creates hour-by-hour plans that users can customize, edit, or regenerate.
4. Dashboard: Houses saved itineraries, analytics, and visited country statistics.

User Context:
- The user is currently viewing the page path: "${pathname || "/"}" on the website.

Instructions:
- Keep your answers highly concise, direct, and under 3 sentences.
- Answer travel questions or explain how to use IntelliTrip.`;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { text: "Gemini API key is not configured in environment variables." },
        { status: 500 }
      );
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-3.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: `${systemPrompt}\n\nUser Question: ${message}` }],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini API Error Details:", response.status, errText);
      return NextResponse.json(
        { text: `Error communicating with Gemini AI service: ${errText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    const botText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I am here to help you plan your travel. Could you rephrase your question?";

    return NextResponse.json({ text: botText });
  } catch (error) {
    console.error("Gemini API error:", error);
    return NextResponse.json(
      { text: "Internal server error occurred while processing chat." },
      { status: 500 }
    );
  }
}
