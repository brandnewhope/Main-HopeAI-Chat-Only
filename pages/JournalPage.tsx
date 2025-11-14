import React, { useState, useEffect, useCallback } from 'react';
import { JournalEntry, HopeTrackerAnswers, ReflectionAnswers, User } from '../types';
import { JoyfulIcon, HopefulIcon, PeacefulIcon, HeavyIcon, DrainedIcon, JournalIcon } from '../components/Icons';

interface JournalPageProps {
  setHeaderExtras: (extras: React.ReactNode) => void;
  journalEntries: JournalEntry[];
  addJournalEntry: (trackerAnswers: HopeTrackerAnswers, reflectionAnswers?: ReflectionAnswers) => Promise<JournalEntry | null>;
  isSummarizing: boolean;
  user: User | null;
}

const formatDateToKey = (date: Date, timeZone?: string): string => {
  try {
    return date.toLocaleDateString('en-CA', { timeZone });
  } catch (e) {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
};

const FeelingOption: React.FC<{ icon: React.ReactNode, label: string, isSelected: boolean, onClick: () => void }> = ({ icon, label, isSelected, onClick }) => (
    <button onClick={onClick} className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-all duration-200 w-16 ${isSelected ? 'bg-[#b08047] text-white scale-110' : 'bg-white hover:bg-gray-100 text-gray-600'}`}>
        <div className={`w-7 h-7 transition-colors ${isSelected ? 'text-white' : 'text-gray-500'}`}>{icon}</div>
        <span className="text-xs font-semibold">{label}</span>
    </button>
);

const ScaleInput: React.FC<{ level: number, setLevel: (level: number) => void, scaleType: 'stress' | 'peace' }> = ({ level, setLevel, scaleType }) => {
    
    const getColors = (value: number): { bg: string; text: string } => {
        if (scaleType === 'stress') {
            // Calming blue -> cautionary yellow -> alert red
            if (value <= 3) return { bg: 'bg-sky-300', text: 'text-sky-900' };
            if (value <= 6) return { bg: 'bg-amber-300', text: 'text-amber-900' };
            return { bg: 'bg-rose-400', text: 'text-white' };
        } else { // peace
            // Muted orange -> serene teal -> vibrant emerald
            if (value <= 3) return { bg: 'bg-orange-300', text: 'text-orange-900' };
            if (value <= 6) return { bg: 'bg-teal-300', text: 'text-teal-900' };
            return { bg: 'bg-emerald-400', text: 'text-white' };
        }
    };
    
    return (
        <div className="flex flex-wrap justify-center gap-0.5">
            {Array.from({ length: 10 }, (_, i) => i + 1).map(num => {
                const isSelected = level === num;
                const { bg: bgColor, text: textColor } = isSelected ? getColors(level) : { bg: 'bg-white', text: 'text-[#202020]/70' };

                let buttonClasses = `flex-shrink-0 w-7 h-7 rounded-full transition-all duration-200 flex items-center justify-center font-bold text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#b08047] `;

                if (isSelected) {
                    buttonClasses += `${bgColor} ${textColor} scale-110 shadow-lg`;
                } else {
                    buttonClasses += 'bg-white shadow-sm hover:bg-[#f4f1ed] text-[#202020]/70';
                }
                
                return (
                    <button
                        key={num}
                        onClick={() => setLevel(num)}
                        className={buttonClasses}
                    >
                        {num}
                    </button>
                );
            })}
        </div>
    );
};


const JournalPage: React.FC<JournalPageProps> = ({ setHeaderExtras, journalEntries, addJournalEntry, isSummarizing, user }) => {
    const [todayEntry, setTodayEntry] = useState<JournalEntry | null>(null);
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState<Partial<HopeTrackerAnswers & ReflectionAnswers>>({});
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        setHeaderExtras(null);
        const todayKey = formatDateToKey(new Date(), user?.timezone);
        const existingEntry = journalEntries.find(entry =>
            formatDateToKey(new Date(entry.date), user?.timezone) === todayKey && entry.trackerAnswers
        );
        if (existingEntry) {
            setTodayEntry(existingEntry);
            setIsComplete(true);
        } else {
            setTodayEntry(null);
            setIsComplete(false);
            setStep(0);
            setAnswers({});
        }
    }, [journalEntries, setHeaderExtras, user]);

    const handleAnswer = (key: keyof (HopeTrackerAnswers & ReflectionAnswers), value: any) => {
        setAnswers(prev => ({ ...prev, [key]: value }));
    };

    const handleNext = () => {
        setStep(prev => prev + 1);
    };
    
    const handleFinish = useCallback(async (withReflection: boolean) => {
        const trackerData = {
            overallFeeling: answers.overallFeeling || 'Peaceful',
            stressLevel: answers.stressLevel || 5,
            peaceLevel: answers.peaceLevel || 5,
            emotions: answers.emotions || '',
            hardThing: answers.hardThing || '',
            peaceOrJoy: answers.peaceOrJoy || '',
            devotionalTruth: answers.devotionalTruth || '',
            godsLove: answers.godsLove || '',
            thankfulThings: answers.thankfulThings || '',
            growth: answers.growth || '',
        };
        
        let reflectionData: ReflectionAnswers | undefined = undefined;
        if(withReflection) {
            reflectionData = {
                notice: answers.notice || '',
                understand: answers.understand || '',
                truth: answers.truth || '',
                renew: answers.renew || '',
                act: answers.act || '',
            }
        }

        const finalEntry = await addJournalEntry(trackerData, reflectionData);
        if (finalEntry) {
            setTodayEntry(finalEntry);
        }
        setIsComplete(true);

    }, [answers, addJournalEntry]);


    const renderStep = () => {
        const trackerSteps = [
            { key: 'overallFeeling', question: 'How did I feel overall today?', type: 'emoji' },
            { key: 'stressLevel', question: 'My stress level today:', type: 'scale' },
            { key: 'peaceLevel', question: 'My peace level today:', type: 'scale' },
            { key: 'emotions', question: 'What emotions did I experience most today?', type: 'text' },
            { key: 'hardThing', question: 'One thing that felt hard today:', type: 'text' },
            { key: 'peaceOrJoy', question: 'One thing that brought peace or joy:', type: 'text' },
            { key: 'devotionalTruth', question: 'A truth from today’s devotional that stayed with me:', type: 'text' },
            { key: 'godsLove', question: 'How did I sense God’s love today?', type: 'text' },
            { key: 'thankfulThings', question: 'Write 2–3 things you’re thankful for today — even the small ones.', type: 'text' },
            { key: 'growth', question: 'What is one way I’ve grown since yesterday?', type: 'text' },
        ];
        
        const reflectionSteps = [
            { key: 'notice', question: "What am I noticing about my emotions, thoughts, or patterns today?", type: 'text' },
            { key: 'understand', question: "Why might I be feeling or reacting this way? What deeper need or belief might be beneath it?", type: 'text' },
            { key: 'truth', question: "What truth from God’s Word speaks into this situation or emotion?", type: 'text' },
            { key: 'renew', question: "How can I shift my perspective, attitude, or focus toward hope and gratitude?", type: 'text' },
            { key: 'act', question: "What is one small step I can take today to walk in renewed hope and peace?", type: 'text' },
        ];
        
        if (isSummarizing) {
             return <div className="text-center p-8 space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b08047] mx-auto"></div>
                <p className="text-[#202020]/70">HopeAI is reflecting on your day...</p>
            </div>;
        }

        if (isComplete && todayEntry) {
            return (
                <div className="p-4 md:p-8 max-w-2xl mx-auto text-center">
                    <h1 className="text-2xl text-[#202020]">Today's Reflection is Complete</h1>
                    <div className="mt-6 p-6 bg-white rounded-2xl shadow-md text-left space-y-4">
                        <h2 className="text-lg text-[#b08047]">A Gentle Summary</h2>
                        <p className="text-[#202020]/80 italic">{todayEntry.summary}</p>
                        <p className="text-xs text-[#202020]/50 pt-2 border-t border-gray-200">
                            Your full entry has been saved to "Past Entries".
                        </p>
                    </div>
                </div>
            );
        }

        const currentStepData = step < trackerSteps.length ? trackerSteps[step] : (step === trackerSteps.length ? 'prayer' : (step > trackerSteps.length + 1 ? reflectionSteps[step - trackerSteps.length - 2] : 'deeper_dive_prompt'));

        if (!currentStepData) return null;

        if (currentStepData === 'prayer') {
            return <div className="text-center p-8 space-y-6">
                <p className="text-lg italic text-[#202020]/80">“Father, thank You for today — for every small victory, every reminder of Your nearness, and every breath of peace. Even in my weakness, You are here. Help me rest in Your love tonight and wake renewed with hope. Amen.”</p>
                <div className="space-x-4">
                    <button onClick={() => handleFinish(false)} className="px-6 py-2 bg-white text-[#b08047] font-semibold rounded-full shadow-md hover:bg-gray-50 transition">Finish for Today</button>
                    <button onClick={handleNext} className="px-6 py-2 bg-[#b08047] text-white font-semibold rounded-full shadow-md hover:bg-[#a06037] transition">Go Deeper</button>
                </div>
            </div>;
        }
        
         if (currentStepData === 'deeper_dive_prompt') {
            return <div className="text-center p-8 space-y-6">
                <h2 className="text-xl">5-Step Hope Reflection</h2>
                <p className="text-[#202020]/70">Let's go a little deeper into your reflections for today.</p>
                <button onClick={handleNext} className="px-6 py-2 bg-[#b08047] text-white font-semibold rounded-full shadow-md hover:bg-[#a06037] transition">Begin</button>
            </div>;
        }
        
        const { key, question, type } = currentStepData as { key: keyof (HopeTrackerAnswers & ReflectionAnswers), question: string, type: string };
        
        let inputComponent;

        const feelingOptions = [
            { label: 'Joyful', icon: <JoyfulIcon /> },
            { label: 'Hopeful', icon: <HopefulIcon /> },
            { label: 'Peaceful', icon: <PeacefulIcon /> },
            { label: 'Heavy', icon: <HeavyIcon /> },
            { label: 'Drained', icon: <DrainedIcon /> },
        ];

        switch (type) {
            case 'emoji':
                inputComponent = (
                    <div className="flex justify-center space-x-1 md:space-x-2">
                        {feelingOptions.map(opt => (
                            <FeelingOption
                                key={opt.label}
                                icon={opt.icon}
                                label={opt.label}
                                isSelected={answers[key] === opt.label}
                                onClick={() => handleAnswer(key, opt.label)}
                            />
                        ))}
                    </div>
                );
                break;
            case 'scale':
                inputComponent = (
                    <div className="flex justify-center">
                        <ScaleInput
                            level={answers[key] as number || 0}
                            setLevel={(level) => handleAnswer(key, level)}
                            scaleType={key === 'stressLevel' ? 'stress' : 'peace'}
                        />
                    </div>
                );
                break;
            case 'text':
                inputComponent = (
                    <textarea
                        value={answers[key] || ''}
                        onChange={(e) => handleAnswer(key, e.target.value)}
                        rows={4}
                        className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b08047] resize-none bg-gray-50 text-[#202020]"
                        placeholder="Your thoughts here..."
                    />
                );
                break;
            default:
                inputComponent = null;
        }

        const isLastTrackerStep = step === trackerSteps.length - 1;
        const isLastReflectionStep = step === trackerSteps.length + reflectionSteps.length + 1;

        return (
            <div className="p-4 bg-white rounded-2xl shadow-md">
                <h2 className="text-xl text-center text-[#202020] mb-6">{question}</h2>
                {inputComponent}
                <div className="mt-6 text-center">
                    <button
                        onClick={isLastTrackerStep ? handleNext : (isLastReflectionStep ? () => handleFinish(true) : handleNext)}
                        className="px-6 py-2 bg-[#b08047] text-white font-semibold rounded-full shadow-md hover:bg-[#a06037] transition disabled:bg-gray-300"
                        disabled={type !== 'text' && !answers[key]}
                    >
                        {isLastTrackerStep ? "Continue" : (isLastReflectionStep ? "Finish Reflection" : "Next")}
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="h-full overflow-y-auto">
            <div className="p-4 md:p-8 max-w-2xl mx-auto pb-20">
                {renderStep()}
            </div>
        </div>
    );
};

export default JournalPage;
