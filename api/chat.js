import { GoogleGenAI, FunctionDeclaration, Type } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../src/constants';

const saveConversationToJournalFunctionDeclaration = {
  name: 'saveConversationToJournal',
  description: 'Saves the current conversation transcript to the user\'s journal for later reflection. Call this function when the user explicitly asks to save, remember, or journal the current conversation.',
  parameters: {
    type: Type.OBJECT,
    properties: {},
  },
};

const getTimeOfDay = (timeZone) => {
    try {
        const hourString = new Date().toLocaleTimeString('en-US', {
            timeZone,
            hour: 'numeric',
            hourCycle: 'h23'
        });
        const hour = parseInt(hourString, 10);
        if (hour >= 5 && hour < 12) return 'morning';
        if (hour >= 12 && hour < 17) return 'afternoon';
        return 'evening';
    } catch (e) {
        return 'day';
    }
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  const { history, message, user } = req.body;

  if (!process.env.API_KEY) {
    res.status(500).json({ error: 'API key is not configured.' });
    return;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const timeOfDay = user ? getTimeOfDay(user.timezone) : 'day';
    const personalizedSystemInstruction = (user 
        ? `Your user's name is ${user.firstName}. Address them by their name when appropriate in a natural, coaching tone. ${SYSTEM_INSTRUCTION}`
        : SYSTEM_INSTRUCTION
    ).replace('[TIME_OF_DAY]', timeOfDay);

    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: personalizedSystemInstruction,
            tools: [{ functionDeclarations: [saveConversationToJournalFunctionDeclaration] }],
        },
        history: history.map(t => ({
            role: t.sender === 'user' ? 'user' : 'model',
            parts: [{ text: t.text }]
        }))
    });

    const stream = await chat.sendMessageStream({ message });
    
    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Transfer-Encoding', 'chunked');

    for await (const chunk of stream) {
      if (chunk.functionCalls) {
        // Instead of executing, send a special signal to the client
        res.write('[FUNCTION_CALL:saveConversationToJournal]');
      }
      if (chunk.text) {
        res.write(chunk.text);
      }
    }
    res.end();

  } catch (error) {
    console.error('Error in chat API:', error);
    res.status(500).json({ error: 'Failed to get response from AI model.' });
  }
}
