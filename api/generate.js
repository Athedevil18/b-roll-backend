import { GoogleGenAI } from '@google/genai';

export default async function handler(req, res) {
  // Allow your Chrome extension to talk to this endpoint securely
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const { scriptText } = req.body;
    
    // Connect to Gemini using the key you will provide in Vercel
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    // Tell Gemini exactly what to do
    const prompt = `Read the following script and extract exactly 5 short, highly visual search terms (1 to 3 words each) that can be used to find stock video B-roll. Return ONLY the terms separated by commas, nothing else. Script: "${scriptText.substring(0, 1000)}"`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
    });
    
    // Send the keywords back to your extension
    return res.status(200).json({ keywords: response.text });
    
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
