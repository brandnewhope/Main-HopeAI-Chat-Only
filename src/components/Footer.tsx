import React from 'react';
import { HomeIcon, ChatIcon, LibraryIcon, JournalIcon, CalendarIcon } from './Icons';

interface FooterProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const NavItem: React.FC<{
  label: string;
  page: string;
  aliases?: string[];
  icon: React.ReactNode;
  activePage: string;
  setActivePage: (page: string) => void;
}> = ({ label, page, aliases = [], icon, activePage, setActivePage }) => {
  const isActive = activePage === page || aliases.includes(activePage);
  return (
    <button
      id={`footer-${page.toLowerCase()}`}
      onClick={() => setActivePage(page)}
      className={`flex flex-col items-center justify-center space-y-1 w-full p-2 transition-colors duration-200 focus:outline-none rounded-md ${
        isActive ? 'text-white' : 'text-white/70 hover:text-white'
      }`}
    >
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
};

const Footer: React.FC<FooterProps> = ({ activePage, setActivePage }) => {
  return (
    <footer className="bg-[#b08047]">
      <nav className="flex items-center justify-around max-w-2xl mx-auto px-2 py-1.5">
        <NavItem
          label="Home"
          page="HOME"
          icon={<HomeIcon className="h-6 w-6" />}
          activePage={activePage}
          setActivePage={setActivePage}
        />
        <NavItem
          label="Chat"
          page="CHAT_MENU"
          aliases={['CHAT']}
          icon={<ChatIcon className="h-6 w-6" />}
          activePage={activePage}
          setActivePage={setActivePage}
        />
        <NavItem
          label="Library"
          page="LIBRARY"
          aliases={['DEVOTIONAL_PLAYER']}
          icon={<LibraryIcon className="h-6 w-6" />}
          activePage={activePage}
          setActivePage={setActivePage}
        />
        <NavItem
          label="Reflection"
          page="JOURNAL"
          aliases={['PAST_ENTRIES']}
          icon={<JournalIcon className="h-6 w-6" />}
          activePage={activePage}
          setActivePage={setActivePage}
        />
        <NavItem
          label="My Journey"
          page="MY_JOURNEY"
          aliases={['ACTIVITY_DETAIL']}
          icon={<CalendarIcon className="h-6 w-6" />}
          activePage={activePage}
          setActivePage={setActivePage}
        />
      </nav>
    </footer>
  );
};

export default Footer;
