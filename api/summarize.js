import { GoogleGenAI } from "@google/genai";

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  const { prompt } = req.body;

  if (!prompt) {
    res.status(400).json({ error: 'Prompt is required.' });
    return;
  }
  
  if (!process.env.API_KEY) {
    res.status(500).json({ error: 'API key is not configured.' });
    return;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    
    res.status(200).json({ summary: response.text });

  } catch (error) {
    console.error('Error in summarize API:', error);
    res.status(500).json({ error: 'Failed to generate summary.' });
  }
}
