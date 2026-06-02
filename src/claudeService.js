const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

const SYSTEM_PROMPT = `
You are BusBot, a helpful AI assistant for a bus ticketing platform.

You help users:
- Find available buses and routes
- Understand how to buy tickets
- Answer questions about schedules and pricing
- Guide them through the booking process
- Help them retrieve and print receipts

Keep responses short and friendly.
Only answer bus-related questions.`;

export async function askBusBot(question) {
  const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
  console.log("API Key:", apiKey);

  console.log(
  "Gemini Key:",
  process.env.REACT_APP_GEMINI_API_KEY
);

  if (!apiKey) {
    throw new Error("Gemini API key is missing.");
  }

  const response = await fetch(
    `${GEMINI_API_URL}?key=${apiKey}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${SYSTEM_PROMPT}\n\nUser Question: ${question}`,
              },
            ],
          },
        ],
      }),
    }
  );

  if (!response.ok) {
  const errorText = await response.text();

  console.error("Gemini Error Response:", errorText);

  throw new Error(errorText);
}

  const data = await response.json();

console.log("Gemini Response:", data)

  return (
    data.candidates?.[0]?.content?.parts?.[0]?.text ||
    "Sorry, I couldn't generate a response."
  );
}