import React, { useState, useEffect } from 'react';
import type { Devotional, DevotionalSeries } from '../data/devotionals';
import { JournalIcon } from '../components/Icons';

interface DevotionalPlayerPageProps {
  setHeaderExtras: (extras: React.ReactNode) => void;
  series: DevotionalSeries;
  devotional: Devotional;
  onComplete: (questionsAndAnswers: { question: string; answer: string }[]) => void;
  isSummarizing: boolean;
}

const DevotionalPlayerPage: React.FC<DevotionalPlayerPageProps> = ({
  setHeaderExtras,
  series,
  devotional,
  onComplete,
  isSummarizing,
}) => {
  const [answers, setAnswers] = useState<string[]>(() => 
    devotional.reflectionQuestions.map(() => '')
  );

  useEffect(() => {
    setHeaderExtras(null);
  }, [series, devotional, setHeaderExtras]);

  const handleAnswerChange = (index: number, value: string) => {
    setAnswers(prev => {
      const newAnswers = [...prev];
      newAnswers[index] = value;
      return newAnswers;
    });
  };

  const handleComplete = () => {
    const questionsAndAnswers = devotional.reflectionQuestions.map((question, index) => ({
      question,
      answer: answers[index] || '',
    }));
    onComplete(questionsAndAnswers);
  };
  
  const allQuestionsAnswered = answers.every(answer => answer.trim() !== '');

  return (
    <div className="h-full overflow-y-auto">
        <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-8 pb-20">
            <header className="text-center">
                <h1 className="text-3xl text-[#202020]">{devotional.title}</h1>
                <p className="mt-2 text-[#202020]/70">{series.title} - Day {devotional.day}</p>
            </header>
            
            <div className="p-6 bg-white rounded-2xl shadow-md">
                <h2 className="text-sm font-bold uppercase text-[#b08047]/80 tracking-wider mb-2">Scripture</h2>
                <blockquote className="border-l-4 border-[#ceb792] pl-4 italic">
                    <p className="text-[#202020]/90">"{devotional.scripture.text}"</p>
                    <cite className="block mt-2 text-sm text-[#202020]/70 not-italic">{devotional.scripture.reference}</cite>
                </blockquote>
            </div>
            
            <div className="p-6 bg-white rounded-2xl shadow-md">
                <h2 className="text-sm font-bold uppercase text-[#b08047]/80 tracking-wider mb-2">Reflection</h2>
                <p className="text-[#202020]/80 whitespace-pre-line leading-relaxed">{devotional.reflection}</p>
            </div>
            
            <div className="p-6 bg-white rounded-2xl shadow-md">
                <h2 className="text-sm font-bold uppercase text-[#b08047]/80 tracking-wider mb-2">Prayer</h2>
                <p className="text-[#202020]/80 whitespace-pre-line italic">{devotional.prayer}</p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-md">
                <h2 className="text-sm font-bold uppercase text-[#b08047]/80 tracking-wider mb-4">Reflection Questions</h2>
                <div className="space-y-6">
                    {devotional.reflectionQuestions.map((question, index) => (
                        <div key={index}>
                            <label className="block text-md font-semibold text-[#202020] mb-2">{question}</label>
                            <textarea
                                value={answers[index]}
                                onChange={(e) => handleAnswerChange(index, e.target.value)}
                                rows={4}
                                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b08047] resize-none bg-gray-50 text-[#202020]"
                                placeholder="Your thoughts here..."
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="text-center">
                <button
                    onClick={handleComplete}
                    disabled={isSummarizing || !allQuestionsAnswered}
                    className="inline-flex items-center justify-center space-x-3 px-8 py-3 bg-[#b08047] text-white font-semibold rounded-full shadow-lg hover:bg-[#a06037] active:bg-[#8a5430] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#b08047]/50 disabled:bg-[#ceb792] disabled:cursor-not-allowed"
                >
                    {isSummarizing ? (
                        <>
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                            <span>Saving...</span>
                        </>
                    ) : (
                        <>
                            <JournalIcon className="h-5 w-5" />
                            <span>Complete & Save to Journal</span>
                        </>
                    )}
                </button>
                {!allQuestionsAnswered && <p className="text-xs text-[#202020]/60 mt-2">Please answer all questions to complete the devotional.</p>}
            </div>
        </div>
    </div>
  );
};

export default DevotionalPlayerPage;
