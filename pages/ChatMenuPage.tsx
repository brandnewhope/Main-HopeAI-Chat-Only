import React, { useEffect, useState } from 'react';
import { CrossIcon, VerseIcon, EncourageIcon, ChatIcon, ChevronRightIcon, ThoughtBubbleIcon, EmotionsIcon, PaperAirplaneIcon, PeaceSignIcon } from '../components/Icons';

interface ChatMenuPageProps {
  setHeaderExtras: (extras: React.ReactNode) => void;
  setActivePage: (page: string) => void;
  startNewChat: (prompt: string) => void;
  continueChat: () => void;
  hasExistingChat: boolean;
}

const PROMPTS = [
    { icon: <CrossIcon className="h-6 w-6"/>, text: "I Need Prayer", prompt: "I need prayer" },
    { icon: <VerseIcon className="h-6 w-6"/>, text: "Share A Verse With Me", prompt: "Can you share a verse with me" },
    { icon: <ThoughtBubbleIcon className="h-6 w-6"/>, text: "Help Me Take My Thoughts Captive", prompt: "I'm struggling with my thoughts. Can you help me take them captive?" },
    { icon: <EncourageIcon className="h-6 w-6"/>, text: "I Need Encouragement", prompt: "I need some encouragement today." },
    { icon: <PeaceSignIcon className="h-6 w-6"/>, text: "Help Me Find Peace", prompt: "I'm feeling anxious and need help finding peace." },
    { icon: <EmotionsIcon className="h-6 w-6"/>, text: "Help Me Process My Emotions", prompt: "I'm feeling overwhelmed by my emotions and need help processing them." },
];

const PromptCard: React.FC<{
    icon: React.ReactNode;
    text: string;
    onClick: () => void;
}> = ({ icon, text, onClick }) => (
    <button
        onClick={onClick}
        className="flex flex-col items-center justify-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#b08047] focus:ring-opacity-75 h-32"
    >
        <div className="p-3 bg-[#f4f1ed] rounded-full text-[#b08047]">
            {icon}
        </div>
        <p className="mt-3 font-semibold text-sm text-[#202020]">{text}</p>
    </button>
);


const ChatMenuPage: React.FC<ChatMenuPageProps> = ({ setHeaderExtras, setActivePage, startNewChat, continueChat, hasExistingChat }) => {
    const [textInput, setTextInput] = useState('');
    const [isSending, setIsSending] = useState(false);

    useEffect(() => {
        setHeaderExtras(null);
    }, [setHeaderExtras]);
    
    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const userMessage = textInput.trim();
        if (!userMessage || isSending) return;
        setIsSending(true);
        startNewChat(userMessage);
    };

  return (
    <div className="flex flex-col h-full w-full">
        <main className="flex-1 overflow-y-auto">
            <div className="p-4 md:p-8 max-w-2xl mx-auto">
                <h1 className="text-3xl text-[#202020] tracking-tight">Chat with HopeAI</h1>
                <p className="mt-2 text-[#202020]/80">How can HopeAI walk with you today?</p>
            
                {hasExistingChat && (
                    <div className="mt-8">
                        <button
                            onClick={continueChat}
                            className="flex items-center justify-between w-full bg-white p-4 rounded-xl shadow-md hover:shadow-lg hover:bg-gray-50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#b08047] focus:ring-opacity-75"
                        >
                            <div className="flex items-center">
                                <div className="p-3 bg-[#f4f1ed] rounded-full text-[#b08047]">
                                    <ChatIcon className="h-6 w-6" />
                                </div>
                                <div className="ml-4 text-left">
                                    <h3 className="text-md text-[#202020]">Continue Conversation</h3>
                                    <p className="text-sm text-[#202020]/70">Pick up where you left off.</p>
                                </div>
                            </div>
                            <ChevronRightIcon className="h-6 w-6 text-[#ceb792]" />
                        </button>
                        <div className="my-6 text-center">
                            <span className="text-xs font-semibold text-[#202020]/50 uppercase">Or Start a New Topic</span>
                        </div>
                    </div>
                )}

                <div className={`grid grid-cols-2 sm:grid-cols-3 gap-4 ${hasExistingChat ? '' : 'mt-8'}`}>
                    {PROMPTS.map((p) => (
                        <PromptCard 
                            key={p.text} 
                            icon={p.icon} 
                            text={p.text} 
                            onClick={() => startNewChat(p.prompt)}
                        />
                    ))}
                </div>
            </div>
        </main>
         <footer className="flex-shrink-0 px-4 pt-2 pb-2 bg-[#f4f1ed] border-t border-[#ceb792]/50">
            <div className="max-w-4xl mx-auto">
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
                    placeholder="Type to start a new conversation..."
                    rows={1}
                    className="flex-1 w-full pl-5 pr-4 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#b08047] resize-none bg-white text-[#202020] placeholder:text-[#202020]/60"
                    disabled={isSending}
                />
                <button
                    type="submit"
                    disabled={isSending || !textInput.trim()}
                    aria-label="Start new text conversation"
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

export default ChatMenuPage;