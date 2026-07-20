import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { destination, budget, days, style, interests, travelers } = await request.json();

    const systemPrompt = `You are the IntelliTrip AI Itinerary Planner. You generate complete, high-quality, structured JSON travel itineraries.
    
    Return your response strictly as a JSON object matching this schema structure:
    {
      "title": "A short marketing title",
      "summary": "1 sentence high level overview",
      "packingList": ["item 1", "item 2"],
      "tips": ["tip 1", "tip 2"],
      "budgetBreakdown": {
        "lodging": "Estimate percentage or dollar cap",
        "dining": "Estimate percentage or dollar cap",
        "transit": "Estimate percentage or dollar cap",
        "activities": "Estimate percentage or dollar cap"
      },
      "days": [
        {
          "dayNumber": 1,
          "schedule": [
            { "time": "9:00 AM", "activity": "Activity description", "cost": "Est price" }
          ]
        }
      ]
    }`;

    const prompt = `Generate a travel plan with these constraints:
    - Destination: ${destination}
    - Budget limit: ${budget}
    - Length: ${days} days
    - Style: ${style}
    - Interests: ${interests}
    - Travelers count: ${travelers}

    Generate all details. Lodging, dining, transit, and activities percentages MUST sum up cleanly.`;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-3.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: `${systemPrompt}\n\n${prompt}` }],
            },
          ],
          generationConfig: {
            responseMimeType: "application/json"
          }
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json(
        { error: `Gemini API error: ${errText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    const botText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    // Parse to ensure it is valid JSON
    const parsedItinerary = JSON.parse(botText);

    return NextResponse.json(parsedItinerary);
  } catch (error) {
    console.error("Gemini Itinerary API error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred while generating itinerary." },
      { status: 500 }
    );
  }
}
