import React, { useState, useCallback, useEffect, useRef } from 'react';
import type { TranscriptEntry, User } from '../types';
import { PaperAirplaneIcon } from '../components/Icons';
import { ConversationView } from '../components/ConversationView';

interface ChatPageProps {
  transcripts: TranscriptEntry[];
  setTranscripts: React.Dispatch<React.SetStateAction<TranscriptEntry[]>>;
  setHeaderExtras: (extras: React.ReactNode) => void;
  initialChatPrompt: string | null;
  clearInitialChatPrompt: () => void;
  addChatJournalEntry: (transcript: TranscriptEntry[]) => Promise<void>;
  user: User | null;
}

const ChatPage: React.FC<ChatPageProps> = ({ 
  transcripts, 
  setTranscripts, 
  setHeaderExtras,
  initialChatPrompt,
  clearInitialChatPrompt,
  addChatJournalEntry,
  user,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  
  const transcriptsRef = useRef(transcripts);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    transcriptsRef.current = transcripts;
  }, [transcripts]);
  
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = mainRef.current.scrollHeight;
    }
  }, [transcripts]);

  useEffect(() => {
    setHeaderExtras(null);
  }, [setHeaderExtras]);
  
  const sendTextMessage = useCallback(async (message: string) => {
    setIsSending(true);
    setError(null);

    const newUserEntry: TranscriptEntry = { id: `user-${Date.now()}`, sender: 'user', text: message, isFinal: true };
    const currentTranscripts = [...transcriptsRef.current, newUserEntry];
    setTranscripts(currentTranscripts);

    const modelResponseId = `model-${Date.now()}`;
    setTranscripts(prev => [...prev, { id: modelResponseId, sender: 'model', text: '...', isFinal: false }]);

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                history: currentTranscripts.slice(0, -1), // Send history up to the user's message
                message: message,
                user: user 
            }),
        });

        if (!response.ok || !response.body) {
            throw new Error(`API error: ${response.statusText}`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullResponse = '';

        while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            
            const chunk = decoder.decode(value, { stream: true });
            fullResponse += chunk;

            setTranscripts(prev => prev.map(t => 
                t.id === modelResponseId ? { ...t, text: fullResponse } : t
            ));
        }
        
        // Finalize the entry
        setTranscripts(prev => prev.map(t => 
            t.id === modelResponseId ? { ...t, text: fullResponse, isFinal: true } : t
        ));

        // Check if a function call was requested (e.g., save to journal)
        if (fullResponse.includes('[FUNCTION_CALL:saveConversationToJournal]')) {
            await addChatJournalEntry(transcriptsRef.current);
            await sendTextMessage("The conversation has been saved to my journal. Please confirm this to me and let me know I can find it in 'My Journey'.");
        }

    } catch (e) {
        console.error("Error sending text message:", e);
        const errorMessage = "Sorry, an unexpected error occurred. Please try again.";
        setError(errorMessage);
        setTranscripts(prev => prev.map(t => 
            t.id === modelResponseId ? { ...t, text: errorMessage, isFinal: true } : t
        ));
    } finally {
        setIsSending(false);
    }
  }, [user, addChatJournalEntry]);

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
