// FIX: Replaced corrupted file content with a functional HomePage component and default export.
import React, { useEffect, useMemo } from 'react';
import { ChatIcon, JournalIcon, CalendarIcon, LibraryIcon, ChevronRightIcon, Logo } from '../components/Icons';
import type { DevotionalProgress, DevotionalSeries } from '../data/devotionals';
import { devotionalSeries } from '../data/devotionals';

interface HomePageProps {
  setHeaderExtras: (extras: React.ReactNode) => void;
  setActivePage: (page: string) => void;
  devotionalProgress: DevotionalProgress;
  startDevotional: (series: DevotionalSeries, day: number) => void;
}

const HomeCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}> = ({ icon, title, description, onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center justify-between w-full bg-white p-4 rounded-2xl shadow-md hover:shadow-lg hover:bg-gray-50 transition-all duration-300 text-left focus:outline-none focus:ring-2 focus:ring-[#b08047] focus:ring-opacity-75"
  >
    <div className="flex items-center">
        <div className="p-3 bg-[#f4f1ed] rounded-full text-[#b08047]">
            {icon}
        </div>
        <div className="ml-4">
            <h3 className="text-lg font-semibold text-[#202020]">{title}</h3>
            <p className="text-sm text-[#202020]/70 mt-1">{description}</p>
        </div>
    </div>
    <ChevronRightIcon className="h-6 w-6 text-[#ceb792] flex-shrink-0" />
  </button>
);


const HomePage: React.FC<HomePageProps> = ({ setHeaderExtras, setActivePage, devotionalProgress, startDevotional }) => {
  useEffect(() => {
    setHeaderExtras(null);
  }, [setHeaderExtras]);
  
  const continueDevotionalInfo = useMemo(() => {
    // FIX: Add type assertions to correctly access properties, as Object.entries on indexed types can be ambiguous for TypeScript.
    const progressEntries = Object.entries(devotionalProgress)
        .sort(([, a], [, b]) => new Date((b as { lastCompletedDate: string }).lastCompletedDate).getTime() - new Date((a as { lastCompletedDate: string }).lastCompletedDate).getTime());

    if (progressEntries.length > 0) {
        const [seriesId, progress] = progressEntries[0];
        const series = devotionalSeries.find(s => s.id === seriesId);
        const typedProgress = progress as { lastCompletedDay: number };
        // FIX: Use typed variable to resolve TypeScript error about 'lastCompletedDay' not existing on 'unknown'.
        if (series && typedProgress.lastCompletedDay < series.devotionals.length) {
            const nextDay = typedProgress.lastCompletedDay + 1;
            return {
                series,
                nextDay,
            };
        }
    }
    return null;
  }, [devotionalProgress]);


  return (
    <div className="flex flex-col h-full">
        <main className="flex-1 overflow-y-auto">
            <div className="p-4 md:p-8 max-w-2xl mx-auto">
                <div className="text-center mb-6">
                    <Logo sizeClass="text-5xl md:text-6xl" className="justify-center" />
                    <p className="mt-3 text-sm text-[#202020]/80">
                        Your Christian Mental Health & Life Coaching Companion For Reflection, Renewal, And Spiritual Growth
                    </p>
                </div>
                
                {continueDevotionalInfo && (
                    <div className="mb-8">
                         <h2 className="text-sm font-bold uppercase text-[#b08047]/80 tracking-wider mb-3">Continue Your Journey</h2>
                         <HomeCard
                            icon={<LibraryIcon className="h-7 w-7" />}
                            title={`${continueDevotionalInfo.series.title}: Day ${continueDevotionalInfo.nextDay}`}
                            description="Pick up where you left off in your devotional."
                            onClick={() => startDevotional(continueDevotionalInfo.series, continueDevotionalInfo.nextDay)}
                        />
                    </div>
                )}


                <div className="space-y-4">
                    <HomeCard
                        icon={<ChatIcon className="h-7 w-7" />}
                        title="Chat with HopeAI"
                        description="Start a conversation for support, prayer, or encouragement."
                        onClick={() => setActivePage('CHAT_MENU')}
                    />
                    <HomeCard
                        icon={<LibraryIcon className="h-7 w-7" />}
                        title="Devotional & Prayer Library"
                        description="Find curated devotionals and prayers for any season of life."
                        onClick={() => setActivePage('LIBRARY')}
                    />
                    <HomeCard
                        icon={<JournalIcon className="h-7 w-7" />}
                        title="Today's Reflection"
                        description="Reflect on your day with guided prompts to nourish your soul."
                        onClick={() => setActivePage('JOURNAL')}
                    />
                    <HomeCard
                        icon={<CalendarIcon className="h-7 w-7" />}
                        title="My Journey"
                        description="Look back on your progress, reflections, and conversations."
                        onClick={() => setActivePage('MY_JOURNEY')}
                    />
                </div>
            </div>
        </main>
    </div>
  );
};

export default HomePage;