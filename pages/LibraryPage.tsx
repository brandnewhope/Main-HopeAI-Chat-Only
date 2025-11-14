import React, { useState, useEffect } from 'react';
import { prayerCategories, PrayerCategory, Prayer } from '../data/prayers';
import { devotionalSeries, DevotionalSeries, DevotionalProgress } from '../data/devotionals';
import { ChevronRightIcon, CheckCircleIcon, JournalIcon } from '../components/Icons';
import { PrayerReflection } from '../types';

interface LibraryPageProps {
  setHeaderExtras: (extras: React.ReactNode) => void;
  startDevotional: (series: DevotionalSeries, day: number) => void;
  devotionalProgress: DevotionalProgress;
  addPrayerJournalEntry: (prayerReflection: PrayerReflection) => Promise<any>;
  isSummarizing: boolean;
}

const LibraryPage: React.FC<LibraryPageProps> = ({ setHeaderExtras, startDevotional, devotionalProgress, addPrayerJournalEntry, isSummarizing }) => {
  const [activeTab, setActiveTab] = useState('devotionals');
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  
  const [userResponses, setUserResponses] = useState<{ [key: string]: string }>({});
  const [submittingPrayerKey, setSubmittingPrayerKey] = useState<string | null>(null);
  const [submittedPrayerKey, setSubmittedPrayerKey] = useState<string | null>(null);

  useEffect(() => {
    setHeaderExtras(null);
  }, [setHeaderExtras]);

  const toggleItem = (id: string) => {
    setExpandedItem(prev => (prev === id ? null : id));
  };
  
  const handleResponseChange = (key: string, value: string) => {
    setUserResponses(prev => ({ ...prev, [key]: value }));
  };
  
  const handleSavePrayer = async (category: PrayerCategory, prayer: Prayer, index: number) => {
    const key = `${category.id}-${index}`;
    const response = userResponses[key];
    if (!response || response.trim() === '') return;
    
    setSubmittingPrayerKey(key);
    await addPrayerJournalEntry({
      prayerTitle: prayer.title,
      prayerText: prayer.text,
      userResponse: response,
    });
    setSubmittingPrayerKey(null);
    setSubmittedPrayerKey(key);
    setUserResponses(prev => {
        const newResponses = {...prev};
        delete newResponses[key];
        return newResponses;
    });
    setTimeout(() => setSubmittedPrayerKey(null), 3000); // Show confirmation for 3s
  };

  const renderDevotionals = () => (
    <div className="mt-6 space-y-4">
      {devotionalSeries.map(series => (
        <div key={series.id} className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300">
          <button 
            onClick={() => toggleItem(series.id)}
            className="w-full flex justify-between items-center p-4 text-left"
            aria-expanded={expandedItem === series.id}
          >
            <h2 className="text-lg font-bold text-[#b08047]">{series.title}</h2>
            <ChevronRightIcon className={`h-6 w-6 text-[#ceb792] transform transition-transform ${expandedItem === series.id ? 'rotate-90' : ''}`} />
          </button>
          {expandedItem === series.id && (
            <div className="border-t border-gray-200 bg-[#f4f1ed]/50 divide-y divide-gray-200">
              {series.devotionals.map((devotional) => {
                const isCompleted = (devotionalProgress[series.id]?.lastCompletedDay || 0) >= devotional.day;
                return (
                  <button 
                    key={devotional.day} 
                    onClick={() => startDevotional(series, devotional.day)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center">
                       {isCompleted ? (
                          <CheckCircleIcon className="h-5 w-5 text-green-600" />
                       ) : (
                          <div className="h-5 w-5 border-2 border-gray-300 rounded-full"></div>
                       )}
                       <h3 className="ml-3 font-semibold text-md text-[#202020]">{`Day ${devotional.day}: ${devotional.title}`}</h3>
                    </div>
                    <ChevronRightIcon className="h-5 w-5 text-gray-400" />
                  </button>
                )
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderPrayers = () => (
    <div className="mt-6 space-y-4">
      {prayerCategories.map(category => (
        <div key={category.id} className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300">
          <button 
            onClick={() => toggleItem(category.id)}
            className="w-full flex justify-between items-center p-4 text-left"
            aria-expanded={expandedItem === category.id}
          >
            <h2 className="text-lg font-bold text-[#b08047]">{category.title}</h2>
            <ChevronRightIcon className={`h-6 w-6 text-[#ceb792] transform transition-transform ${expandedItem === category.id ? 'rotate-90' : ''}`} />
          </button>
          {expandedItem === category.id && (
            <div className="p-4 border-t border-gray-200 space-y-4 bg-[#f4f1ed]/50">
              {category.prayers.map((prayer, index) => {
                const key = `${category.id}-${index}`;
                const isSubmitting = submittingPrayerKey === key;
                const isSubmitted = submittedPrayerKey === key;
                return (
                <div key={key} className="p-4 bg-white rounded-lg shadow-sm">
                  <h3 className="font-semibold text-[#202020]">{prayer.title}</h3>
                  <p className="mt-2 text-[#202020]/80 whitespace-pre-line italic">{prayer.text}</p>
                  {prayer.scripture && (
                      <p className="mt-3 text-sm italic text-[#b08047]">{prayer.scripture}</p>
                  )}
                  <div className="mt-4">
                      <label htmlFor={`prayer-response-${key}`} className="block text-sm font-medium text-[#202020]/80 mb-1">Your Personal Prayer or Reflection</label>
                      <textarea
                          id={`prayer-response-${key}`}
                          value={userResponses[key] || ''}
                          onChange={(e) => handleResponseChange(key, e.target.value)}
                          rows={3}
                          className="w-full p-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b08047] resize-none bg-gray-50 text-[#202020]"
                          placeholder="Lord, I also want to pray for..."
                          disabled={isSubmitting || isSubmitted}
                      />
                  </div>
                  <div className="mt-2 text-right">
                      <button
                        onClick={() => handleSavePrayer(category, prayer, index)}
                        disabled={isSubmitting || isSubmitted || !userResponses[key]?.trim() || isSummarizing}
                        className="inline-flex items-center justify-center space-x-2 px-4 py-2 bg-[#b08047] text-white text-sm font-semibold rounded-full shadow-md hover:bg-[#a06037] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#b08047] disabled:bg-[#ceb792] disabled:cursor-not-allowed"
                      >
                          {isSubmitting ? (
                              <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                <span>Saving...</span>
                              </>
                          ) : isSubmitted ? (
                              <>
                                <CheckCircleIcon className="h-5 w-5" />
                                <span>Saved!</span>
                              </>
                          ) : (
                              <>
                                <JournalIcon className="h-5 w-5" />
                                <span>Save to Journal</span>
                              </>
                          )}
                      </button>
                  </div>
                </div>
              )})}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="h-full overflow-y-auto">
        <div className="p-4 md:p-8 max-w-3xl mx-auto pb-20">
            <h1 className="text-3xl font-bold text-[#202020]">Library</h1>
            <p className="mt-2 text-[#202020]/70">Find curated devotionals and prayers for any season of life.</p>
            
            <div className="mt-6 border-b border-gray-300">
                <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                <button
                    onClick={() => setActiveTab('devotionals')}
                    className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'devotionals'
                        ? 'border-[#b08047] text-[#b08047]'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-400'
                    }`}
                >
                    Devotionals
                </button>
                <button
                    onClick={() => setActiveTab('prayers')}
                    className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'prayers'
                        ? 'border-[#b08047] text-[#b08047]'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-400'
                    }`}
                >
                    Prayers
                </button>
                </nav>
            </div>

            {activeTab === 'devotionals' ? renderDevotionals() : renderPrayers()}
        </div>
    </div>
  );
};

export default LibraryPage;
