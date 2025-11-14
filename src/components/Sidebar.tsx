import React from 'react';
import { Logo, HomeIcon, ChatIcon, JournalIcon, LibraryIcon, SettingsIcon, CalendarIcon, InfoIcon, ArchiveIcon } from './Icons';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const NavItem: React.FC<{
  label: string;
  page: string;
  icon: React.ReactNode;
  activePage: string;
  setActivePage: (page: string) => void;
  isSubItem?: boolean;
}> = ({ label, page, icon, activePage, setActivePage, isSubItem = false }) => {
  const isActive = activePage === page;
  return (
    <li>
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          setActivePage(page);
        }}
        className={`flex items-center p-2 rounded-lg transition-colors duration-200 group ${
          isSubItem ? 'pl-9' : ''
        } ${
          isActive
            ? 'bg-[#f4f1ed] text-[#b08047] font-semibold'
            : 'text-[#202020]/80 hover:bg-[#f4f1ed] hover:text-[#b08047]'
        }`}
      >
        {icon}
        <span className="ml-3">{label}</span>
      </a>
    </li>
  );
};

const NavSection: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <div className="mt-4 pt-4 border-t border-[#ceb792]/30">
        <h3 className="px-2 text-xs text-[#b08047]/80 uppercase tracking-wider">{title}</h3>
        <ul className="mt-2 space-y-1">{children}</ul>
    </div>
);


const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => {
  return (
    <div className="flex flex-col h-full bg-white border-r border-[#ceb792]/30 overflow-y-auto">
      <div className="flex items-center justify-center h-16 flex-shrink-0 px-4 border-b border-[#ceb792]/50 bg-[#f4f1ed]">
        <Logo sizeClass="text-4xl" />
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
            <NavItem label="Home" page="HOME" icon={<HomeIcon />} activePage={activePage} setActivePage={setActivePage} />
        </ul>
        <NavSection title="Tools">
            <NavItem label="Chat with HopeAI" page="CHAT_MENU" icon={<ChatIcon />} activePage={activePage} setActivePage={setActivePage} />
            <NavItem label="My Journey" page="MY_JOURNEY" icon={<CalendarIcon />} activePage={activePage} setActivePage={setActivePage} />
            <div className="pl-4">
              <NavItem label="Today's Entry" page="JOURNAL" icon={<JournalIcon />} activePage={activePage} setActivePage={setActivePage} isSubItem />
              <NavItem label="Past Entries" page="PAST_ENTRIES" icon={<ArchiveIcon />} activePage={activePage} setActivePage={setActivePage} isSubItem />
            </div>
            <NavItem label="Library" page="LIBRARY" icon={<LibraryIcon />} activePage={activePage} setActivePage={setActivePage} />
        </NavSection>

        <NavSection title="Account">
            <NavItem label="Settings" page="SETTINGS" icon={<SettingsIcon />} activePage={activePage} setActivePage={setActivePage} />
        </NavSection>
      </nav>
      <div className="flex-shrink-0 p-4 mt-auto space-y-4">
        <div className="text-left p-3 bg-[#f4f1ed] rounded-lg">
            <p className="text-xs text-[#202020]/80 font-semibold mb-1">
                Need more guidance?
            </p>
            <p className="text-xs text-[#202020]/70">
                Explore additional faith-based coaching programs and resources <a href="https://beacons.ai/brandnewhopecoaching" target="_blank" rel="noopener noreferrer" className="text-[#b08047] font-semibold underline hover:text-[#a06037]">beacons.ai/brandnewhopecoaching</a>
            </p>
            <p className="text-[10px] text-[#202020]/50 mt-3 pt-2 border-t border-[#ceb792]/30">
                © 2025 Cari Barney — Brand New Hope Coaching. HopeAI is the copyrighted property of Cari Barney and Brand New Hope Coaching. All rights reserved.
            </p>
        </div>
        <a 
          href="https://docs.google.com/forms/d/e/1FAIpQLScm_lI4OIdrlHLvxkLsuax00DuG16f5p2gEuuuhqRIMNbZaZg/viewform?usp=header" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="block p-3 bg-[#f4f1ed] rounded-lg hover:bg-[#e9e4dd] transition-colors text-left"
        >
            <p className="text-xs text-[#202020]/80">
                Enjoying HopeAI? We’d love to hear your thoughts! <span className="font-semibold text-[#b08047] underline">Share your feedback</span>
            </p>
        </a>
        <div className="text-center p-3 bg-[#f4f1ed] rounded-lg">
            <p className="text-xs text-[#202020]/70">
                In crisis? <a href="tel:988" className="font-semibold text-[#b08047] underline hover:text-[#a06037]">Call or text 988</a> in the US & Canada or find a helpline <a href="https://findahelpline.com/" target="_blank" rel="noopener noreferrer" className="text-[#b08047] font-semibold underline hover:text-[#a06037]">https://findahelpline.com/</a>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
