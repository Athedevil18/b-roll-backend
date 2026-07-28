import { GoogleGenAI } from '@google/genai';

export default async function handler(req, res) {
  // Add these headers inside your API function before it processes the text
res.setHeader('Access-Control-Allow-Credentials', true);
res.setHeader('Access-Control-Allow-Origin', '*'); 
res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

// Handle the preflight 'OPTIONS' request automatically sent by browsers
if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
}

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
