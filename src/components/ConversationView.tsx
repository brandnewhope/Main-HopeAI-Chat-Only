import React from 'react';
import type { TranscriptEntry } from '../types';

interface ConversationViewProps {
  transcripts: TranscriptEntry[];
}

const TranscriptBubble: React.FC<{ entry: TranscriptEntry }> = ({ entry }) => {
  const isUser = entry.sender === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div 
        className={`max-w-lg md:max-w-xl lg:max-w-2xl px-5 py-3 rounded-2xl ${
            isUser 
                ? 'bg-[#b08047] text-white rounded-br-none' 
                : 'bg-white text-[#202020] rounded-bl-none shadow-md'
        } transition-opacity duration-300 ${entry.isFinal ? 'opacity-100' : 'opacity-80'}`}
      >
        <p className="whitespace-pre-wrap">{entry.text || '...'}</p>
      </div>
    </div>
  );
};

export const ConversationView: React.FC<ConversationViewProps> = ({ transcripts }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="space-y-4">
        {transcripts.length === 0 ? (
          <div className="text-center py-10 px-4 flex flex-col items-center justify-center h-full">
            <p className="text-lg text-[#202020]/80">Your conversation will appear here.</p>
          </div>
        ) : (
          transcripts.map((entry) => <TranscriptBubble key={entry.id} entry={entry} />)
        )}
      </div>
    </div>
  );
};
