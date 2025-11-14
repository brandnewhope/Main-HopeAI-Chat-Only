import React, { useState, useEffect } from 'react';
import { JournalEntry } from '../types';
import { ChevronRightIcon } from '../components/Icons';

interface PastEntriesPageProps {
  setHeaderExtras: (extras: React.ReactNode) => void;
  journalEntries: JournalEntry[];
}

const PastEntriesPage: React.FC<PastEntriesPageProps> = ({ setHeaderExtras, journalEntries }) => {
    const [expandedEntry, setExpandedEntry] = useState<string | null>(null);

    useEffect(() => {
        setHeaderExtras(null);
    }, [setHeaderExtras]);
    
    const toggleEntry = (id: string) => {
        setExpandedEntry(prev => (prev === id ? null : id));
    };

    const EntryDetail: React.FC<{ label: string, value: string | number | undefined }> = ({ label, value }) => (
        value ? <p><strong className="font-semibold text-[#202020]">{label}:</strong> <span className="text-[#202020]/80">{value}</span></p> : null
    );

    return (
        <div className="h-full overflow-y-auto">
            <div className="p-4 md:p-8 max-w-2xl mx-auto pb-20">
                <h1 className="text-3xl font-bold text-[#202020]">Past Entries</h1>
                <p className="mt-2 text-[#202020]/70">Reflect on your journey of hope and growth.</p>
                
                <div className="mt-8 space-y-4">
                    {journalEntries.length === 0 ? (
                        <p className="text-center text-[#202020]/60 py-10">You have no past journal entries yet.</p>
                    ) : (
                        journalEntries.map(entry => (
                            <div key={entry.id} className="bg-white rounded-2xl shadow-md transition-all duration-300">
                                <button onClick={() => toggleEntry(entry.id)} className="flex items-center justify-between w-full p-4 text-left">
                                    <div>
                                        <h2 className="font-bold text-[#b08047]">{new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h2>
                                        <p className="text-sm text-[#202020]/80 mt-1 italic">"{entry.summary}"</p>
                                    </div>
                                    <ChevronRightIcon className={`h-6 w-6 text-[#ceb792] transform transition-transform ${expandedEntry === entry.id ? 'rotate-90' : ''}`} />
                                </button>
                                {expandedEntry === entry.id && (
                                    <div className="p-4 border-t border-gray-200 text-sm space-y-2">
                                        {entry.devotionalReflection ? (
                                            <>
                                                <h3 className="font-bold text-md mb-2 text-[#202020]">
                                                    Reflection on {entry.devotionalReflection.seriesTitle}: Day {entry.devotionalReflection.day}
                                                </h3>
                                                {entry.devotionalReflection.questionsAndAnswers.map((qa, index) => (
                                                    <div key={index} className="pt-2">
                                                        <p className="font-semibold text-[#202020]">{qa.question}</p>
                                                        <p className="text-[#202020]/80 pl-2 border-l-2 border-[#ceb792] mt-1">{qa.answer || "No answer recorded."}</p>
                                                    </div>
                                                ))}
                                            </>
                                        ) : entry.prayerReflection ? (
                                            <>
                                                <h3 className="font-bold text-md mb-2 text-[#202020]">
                                                    Prayer Reflection on "{entry.prayerReflection.prayerTitle}"
                                                </h3>
                                                <div className="pt-2">
                                                    <p className="font-semibold text-[#202020]">Original Prayer</p>
                                                    <p className="text-[#202020]/80 pl-2 border-l-2 border-[#ceb792] mt-1 italic">{entry.prayerReflection.prayerText}</p>
                                                </div>
                                                <div className="pt-2">
                                                    <p className="font-semibold text-[#202020]">Your Reflection</p>
                                                    <p className="text-[#202020]/80 pl-2 border-l-2 border-[#ceb792] mt-1">{entry.prayerReflection.userResponse}</p>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                {entry.trackerAnswers && <>
                                                    <h3 className="font-bold text-md mb-2 text-[#202020]">Daily Hope Tracker</h3>
                                                    <EntryDetail label="Overall Feeling" value={entry.trackerAnswers.overallFeeling} />
                                                    <EntryDetail label="Stress Level" value={`${entry.trackerAnswers.stressLevel}/10`} />
                                                    <EntryDetail label="Peace Level" value={`${entry.trackerAnswers.peaceLevel}/10`} />
                                                    <EntryDetail label="Emotions Experienced" value={entry.trackerAnswers.emotions} />
                                                    <EntryDetail label="Felt Hard" value={entry.trackerAnswers.hardThing} />
                                                    <EntryDetail label="Brought Peace/Joy" value={entry.trackerAnswers.peaceOrJoy} />
                                                    <EntryDetail label="Devotional Truth" value={entry.trackerAnswers.devotionalTruth} />
                                                    <EntryDetail label="Sensed God's Love" value={entry.trackerAnswers.godsLove} />
                                                    <EntryDetail label="Thankful For" value={entry.trackerAnswers.thankfulThings} />
                                                    <EntryDetail label="Growth" value={entry.trackerAnswers.growth} />
                                                </>}

                                                {entry.reflectionAnswers && (
                                                    <div className="pt-4 mt-4 border-t border-gray-200">
                                                        <h3 className="font-bold text-md mb-2 text-[#202020]">Deeper Reflection</h3>
                                                        <EntryDetail label="Notice" value={entry.reflectionAnswers.notice} />
                                                        <EntryDetail label="Understand" value={entry.reflectionAnswers.understand} />
                                                        <EntryDetail label="Truth" value={entry.reflectionAnswers.truth} />
                                                        <EntryDetail label="Renew" value={entry.reflectionAnswers.renew} />
                                                        <EntryDetail label="Act" value={entry.reflectionAnswers.act} />
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default PastEntriesPage;
