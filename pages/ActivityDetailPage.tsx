import React, { useEffect } from 'react';
import { JournalEntry, TranscriptEntry } from '../types';

interface ActivityDetailPageProps {
  activity: JournalEntry;
  setHeaderExtras: (extras: React.ReactNode) => void;
}

const EntryDetail: React.FC<{ label: string, value: string | number | undefined }> = ({ label, value }) => (
    value ? <p><strong className="font-semibold text-[#202020]">{label}:</strong> <span className="text-[#202020]/80">{value}</span></p> : null
);

const TranscriptBubble: React.FC<{ entry: TranscriptEntry }> = ({ entry }) => {
  const isUser = entry.sender === 'user';
  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div 
        className={`max-w-lg md:max-w-xl lg:max-w-2xl px-5 py-3 rounded-2xl ${
            isUser 
                ? 'bg-[#b08047] text-white rounded-br-none' 
                : 'bg-white text-[#202020] rounded-bl-none border border-gray-200 shadow-sm'
        }`}
      >
        <p className="whitespace-pre-wrap">{entry.text || '...'}</p>
      </div>
    </div>
  );
};

const ActivityDetailPage: React.FC<ActivityDetailPageProps> = ({ activity, setHeaderExtras }) => {
    
    useEffect(() => {
        setHeaderExtras(null);
    }, [activity, setHeaderExtras]);

    const renderContent = () => {
        if (activity.devotionalReflection) {
            return (
                <>
                    <h2 className="text-2xl text-[#202020]">
                        Reflection on {activity.devotionalReflection.seriesTitle}: Day {activity.devotionalReflection.day}
                    </h2>
                    <p className="text-md text-[#202020]/70 mb-6">{activity.devotionalReflection.devotionalTitle}</p>
                    {activity.devotionalReflection.questionsAndAnswers.map((qa, index) => (
                        <div key={index} className="pt-4 mt-4 border-t border-gray-200">
                            <p className="font-semibold text-[#202020]">{qa.question}</p>
                            <p className="text-[#202020]/80 pl-2 border-l-2 border-[#ceb792] mt-2">{qa.answer || "No answer recorded."}</p>
                        </div>
                    ))}
                </>
            );
        }

        if (activity.prayerReflection) {
            return (
                <>
                    <h2 className="text-2xl text-[#202020] mb-6">
                        Prayer Reflection on "{activity.prayerReflection.prayerTitle}"
                    </h2>
                    <div className="pt-2">
                        <p className="font-semibold text-[#202020]">Original Prayer</p>
                        <p className="text-[#202020]/80 pl-2 border-l-2 border-[#ceb792] mt-2 italic whitespace-pre-line">{activity.prayerReflection.prayerText}</p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-gray-200">
                        <p className="font-semibold text-[#202020]">Your Reflection</p>
                        <p className="text-[#202020]/80 pl-2 border-l-2 border-[#ceb792] mt-2 whitespace-pre-line">{activity.prayerReflection.userResponse}</p>
                    </div>
                </>
            );
        }

        if (activity.chatReflection) {
            return (
                <>
                    <h2 className="text-2xl text-[#202020] mb-6">
                        Conversation with HopeAI
                    </h2>
                    <div className="space-y-4">
                        {activity.chatReflection.transcript.map((entry) => (
                            <TranscriptBubble key={entry.id} entry={entry} />
                        ))}
                    </div>
                </>
            );
        }

        if (activity.trackerAnswers) {
            return (
                <>
                    <h2 className="text-2xl text-[#202020] mb-6">Journal Reflection Details</h2>
                    <div className="space-y-2">
                        <EntryDetail label="Overall Feeling" value={activity.trackerAnswers.overallFeeling} />
                        <EntryDetail label="Stress Level" value={`${activity.trackerAnswers.stressLevel}/10`} />
                        <EntryDetail label="Peace Level" value={`${activity.trackerAnswers.peaceLevel}/10`} />
                        <EntryDetail label="Emotions Experienced" value={activity.trackerAnswers.emotions} />
                        <EntryDetail label="Felt Hard" value={activity.trackerAnswers.hardThing} />
                        <EntryDetail label="Brought Peace/Joy" value={activity.trackerAnswers.peaceOrJoy} />
                        <EntryDetail label="Devotional Truth" value={activity.trackerAnswers.devotionalTruth} />
                        <EntryDetail label="Sensed God's Love" value={activity.trackerAnswers.godsLove} />
                        <EntryDetail label="Thankful For" value={activity.trackerAnswers.thankfulThings} />
                        <EntryDetail label="Growth" value={activity.trackerAnswers.growth} />
                    </div>

                    {activity.reflectionAnswers && (
                        <div className="pt-4 mt-4 border-t border-gray-200">
                            <h3 className="font-bold text-xl mb-4 text-[#202020]">Deeper Reflection</h3>
                            <div className="space-y-2">
                                <EntryDetail label="Notice" value={activity.reflectionAnswers.notice} />
                                <EntryDetail label="Understand" value={activity.reflectionAnswers.understand} />
                                <EntryDetail label="Truth" value={activity.reflectionAnswers.truth} />
                                <EntryDetail label="Renew" value={activity.reflectionAnswers.renew} />
                                <EntryDetail label="Act" value={activity.reflectionAnswers.act} />
                            </div>
                        </div>
                    )}
                </>
            );
        }

        return <p>No details available for this activity.</p>;
    };

    return (
        <div className="h-full overflow-y-auto">
            <div className="p-4 md:p-8 max-w-2xl mx-auto pb-20">
                <div className="bg-white p-6 rounded-2xl shadow-md">
                    <div className="mb-6 pb-4 border-b border-gray-200">
                        <h3 className="font-bold text-[#b08047]">HopeAI's Gentle Summary</h3>
                        <p className="mt-2 text-[#202020]/80 italic">"{activity.summary}"</p>
                    </div>
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default ActivityDetailPage;
