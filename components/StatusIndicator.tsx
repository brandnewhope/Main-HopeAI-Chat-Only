import React from 'react';
import type { ConnectionState } from '../types';

interface StatusIndicatorProps {
  state: ConnectionState;
  mode: 'VOICE' | 'TEXT';
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ state, mode }) => {
  if (mode === 'TEXT') {
    return (
      <div className="flex items-center space-x-2">
        <span className="text-sm font-medium text-white/80">Text Chat</span>
      </div>
    );
  }

  const statusInfo = {
    IDLE: { text: 'Idle', color: 'bg-white/30' },
    CONNECTING: { text: 'Connecting', color: 'bg-amber-400 animate-pulse' },
    CONNECTED: { text: 'Connected', color: 'bg-green-500' },
    ERROR: { text: 'Error', color: 'bg-red-500' },
    CLOSING: { text: 'Closing', color: 'bg-white/30' },
  };

  const { text, color } = statusInfo[state];

  return (
    <div className="flex items-center space-x-2">
      <span className={`h-3 w-3 rounded-full ${color}`}></span>
      <span className="text-sm font-medium text-white/80">{text}</span>
    </div>
  );
};