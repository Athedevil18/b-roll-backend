import { GoogleGenAI } from '@google/genai';

export default async function handler(req, res) {
  // 1. Set CORS headers so your Chrome extension can communicate with the backend
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // 2. Handle the preflight 'OPTIONS' request automatically sent by browsers
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    // 3. Extract the script text sent from your extension
    const { scriptText } = req.body;

    // Safety check to prevent crashes if the extension sends empty data
    if (!scriptText) {
      return res.status(400).json({ error: "No script text was provided." });
    }

    // 4. Connect to Gemini using the API key in your Vercel Environment Variables
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    // 5. Define the exact instructions for Gemini
    const prompt = `Read the following script and extract exactly 5 short, highly visual search terms (1 to 3 words each) that can be used to find stock video B-roll. Script: ${scriptText}`;

    // 6. Generate the content using a stable model version
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    // 7. Send the generated keywords back to your Chrome extension
    return res.status(200).json({ keywords: response.text });

  } catch (error) {
    // Log the error to Vercel for debugging and send a 500 status back to the extension
    console.error("Generation Error:", error);
    return res.status(500).json({ error: error.message });
  }
}
