import React, { useState, useRef, useCallback, useEffect } from 'react';
import { GoogleGenAI, Chat, FunctionDeclaration, Type } from "@google/genai";
import type { TranscriptEntry, User } from '../types';
import { SYSTEM_INSTRUCTION } from '../constants';
import { PaperAirplaneIcon } from '../components/Icons';
import { ConversationView } from '../components/ConversationView';

interface ChatPageProps {
  transcripts: TranscriptEntry[];
  setTranscripts: React.Dispatch<React.SetStateAction<TranscriptEntry[]>>;
  chatRef: React.MutableRefObject<Chat | null>;
  setHeaderExtras: (extras: React.ReactNode) => void;
  initialChatPrompt: string | null;
  clearInitialChatPrompt: () => void;
  addChatJournalEntry: (transcript: TranscriptEntry[]) => Promise<void>;
  user: User | null;
}

const saveConversationToJournalFunctionDeclaration: FunctionDeclaration = {
  name: 'saveConversationToJournal',
  description: 'Saves the current conversation transcript to the user\'s journal for later reflection. Call this function when the user explicitly asks to save, remember, or journal the current conversation.',
  parameters: {
    type: Type.OBJECT,
    properties: {},
  },
};

const getTimeOfDay = (timeZone: string): string => {
    try {
        const hourString = new Date().toLocaleTimeString('en-US', {
            timeZone,
            hour: 'numeric',
            hourCycle: 'h23' // Use 24-hour format for reliability
        });
        const hour = parseInt(hourString, 10);

        if (hour >= 5 && hour < 12) return 'morning';
        if (hour >= 12 && hour < 17) return 'afternoon'; // up to 4:59 PM
        return 'evening';
    } catch (e) {
        console.warn("Could not determine time of day for timezone, falling back.", e);
        return 'day'; // generic fallback
    }
};


const ChatPage: React.FC<ChatPageProps> = ({ 
  transcripts, 
  setTranscripts, 
  chatRef, 
  setHeaderExtras,
  initialChatPrompt,
  clearInitialChatPrompt,
  addChatJournalEntry,
  user,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  
  const aiRef = useRef<GoogleGenAI | null>(null);
  const transcriptsRef = useRef(transcripts);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    transcriptsRef.current = transcripts;
  }, [transcripts]);

  useEffect(() => {
     aiRef.current = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }, []);
  
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = mainRef.current.scrollHeight;
    }
  }, [transcripts]);

  useEffect(() => {
    setHeaderExtras(null);
  }, [setHeaderExtras]);
  
  const handleFunctionCalls = useCallback(async (calls: any[]) => {
    for (const call of calls) {
      if (call.name === 'saveConversationToJournal') {
            await addChatJournalEntry(transcriptsRef.current);

            if (chatRef.current) {
                const stream = await chatRef.current.sendMessageStream({
                    message: [{
                        functionResponse: {
                            name: call.name,
                            response: { result: 'Successfully saved the conversation. Inform the user that it has been saved to their journal and they can find it in "My Journey".' },
                        }
                    }]
                });

                let fullResponse = '';
                const modelResponseId = `model-${Date.now()}`;
                setTranscripts(prev => [...prev, { id: modelResponseId, sender: 'model', text: '...', isFinal: false }]);
                for await (const chunk of stream) {
                    if(chunk.text) {
                        fullResponse += chunk.text;
                    }
                    setTranscripts(prev => prev.map(t => 
                        t.id === modelResponseId ? { ...t, text: fullResponse } : t
                    ));
                }
                setTranscripts(prev => prev.map(t => 
                    t.id === modelResponseId ? { ...t, text: fullResponse, isFinal: true } : t
                ));
            }
        }
    }
  }, [addChatJournalEntry, setTranscripts]);
  
  const sendTextMessage = useCallback(async (message: string) => {
    setIsSending(true);
    setError(null);

    const timeOfDay = user ? getTimeOfDay(user.timezone) : 'day';
    const personalizedSystemInstruction = (user 
        ? `Your user's name is ${user.firstName}. Address them by their name when appropriate in a natural, coaching tone. ${SYSTEM_INSTRUCTION}`
        : SYSTEM_INSTRUCTION
    ).replace('[TIME_OF_DAY]', timeOfDay);

    try {
        if (!chatRef.current) {
            const ai = aiRef.current;
            if (!ai) throw new Error("AI client not initialized.");
            
            chatRef.current = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction: personalizedSystemInstruction,
                    tools: [{ functionDeclarations: [saveConversationToJournalFunctionDeclaration] }],
                },
                history: transcripts.map(t => ({
                    role: t.sender === 'user' ? 'user' : 'model',
                    parts: [{ text: t.text }]
                }))
            });
        }
        
        setTranscripts(prev => [...prev, { id: `user-${Date.now()}`, sender: 'user', text: message, isFinal: true }]);

        const stream = await chatRef.current.sendMessageStream({ message });
        
        let fullResponse = '';
        const modelResponseId = `model-${Date.now()}`;
        setTranscripts(prev => [...prev, { id: modelResponseId, sender: 'model', text: '...', isFinal: false }]);

        for await (const chunk of stream) {
            if (chunk.functionCalls) {
                await handleFunctionCalls(chunk.functionCalls);
                setTranscripts(prev => prev.filter(t => t.id !== modelResponseId));
                setIsSending(false);
                return; 
            }
            if(chunk.text) {
              fullResponse += chunk.text;
            }
            setTranscripts(prev => prev.map(t => 
                t.id === modelResponseId ? { ...t, text: fullResponse } : t
            ));
        }

        setTranscripts(prev => prev.map(t => 
            t.id === modelResponseId ? { ...t, text: fullResponse, isFinal: true } : t
        ));

    } catch (e) {
        console.error("Error sending text message:", e);
        setError("Sorry, an unexpected error occurred. Please try again.");
    } finally {
        setIsSending(false);
    }
  }, [chatRef, transcripts, setTranscripts, user, handleFunctionCalls]);

  useEffect(() => {
    if (initialChatPrompt) {
        sendTextMessage(initialChatPrompt);
        clearInitialChatPrompt();
    }
  }, [initialChatPrompt, sendTextMessage, clearInitialChatPrompt]);


  useEffect(() => {
    return () => {
      setHeaderExtras(null);
    };
  }, [setHeaderExtras]);
  
  useEffect(() => {
    return () => {
      if (transcriptsRef.current.length > 0) {
        const lastEntry = transcriptsRef.current[transcriptsRef.current.length - 1];
        if (lastEntry && lastEntry.isFinal) {
          addChatJournalEntry(transcriptsRef.current);
        }
      }
    };
  }, [addChatJournalEntry]);

  const handleFormSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      const userMessage = textInput.trim();
      if (!userMessage || isSending) return;
      setTextInput('');
      await sendTextMessage(userMessage);
  };


  return (
    <div className="flex flex-col h-full w-full">
      <main ref={mainRef} className="flex-1 overflow-y-auto px-4 pt-6 pb-32 md:pb-40">
        <ConversationView transcripts={transcripts} />
      </main>

      <footer className="fixed bottom-0 left-0 right-0 md:left-72 bg-[#f4f1ed]/80 backdrop-blur-sm border-t border-[#ceb792]/50">
        <div className="max-w-4xl mx-auto px-4 pt-3 pb-3 md:pb-6">
            {error && <div className="text-red-600 text-center text-sm mb-2">{error}</div>}
            
            <form onSubmit={handleFormSubmit} className="w-full flex items-center space-x-3">
            <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleFormSubmit(e as any);
                    }
                }}
                placeholder="Type your message..."
                rows={1}
                className="flex-1 w-full pl-5 pr-14 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#b08047] resize-none bg-white text-[#202020] placeholder:text-[#202020]/60 disabled:bg-gray-100"
                disabled={isSending}
            />
            <button
                type="submit"
                disabled={isSending || !textInput.trim()}
                aria-label="Send message"
                className="flex-shrink-0 p-3 bg-[#b08047] text-white rounded-full shadow-lg hover:bg-[#a06037] active:bg-[#8a5430] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#b08047] disabled:bg-[#ceb792] disabled:cursor-not-allowed"
            >
                {isSending ? (
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                ) : (
                    <PaperAirplaneIcon className="h-6 w-6" />
                )}
            </button>
            </form>
        </div>
      </footer>
    </div>
  );
};

export default ChatPage;