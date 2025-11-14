import React, { useState, useEffect, useMemo } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '../components/Icons';
import { JournalEntry, User } from '../types';

interface MyJourneyPageProps {
  journalEntries: JournalEntry[];
  viewActivityDetail: (entry: JournalEntry) => void;
  setHeaderExtras: (extras: React.ReactNode) => void;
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

const getActivityTitle = (entry: JournalEntry): string => {
    if (entry.devotionalReflection) {
        return `Devotional: ${entry.devotionalReflection.seriesTitle}`;
    }
    if (entry.prayerReflection) {
        return `Prayer: "${entry.prayerReflection.prayerTitle}"`;
    }
    if (entry.chatReflection) {
        return "Conversation with HopeAI";
    }
    if (entry.trackerAnswers) {
        return `Journal Reflection`;
    }
    return "Activity";
};

const getStreakColors = (streak: number): { circle: string; highlight: string; } => {
    if (streak <= 0) return { circle: 'bg-gray-200 text-gray-800', highlight: 'bg-gray-100' };
    if (streak <= 2) return { circle: 'bg-sky-400 text-white font-bold', highlight: 'bg-sky-100' };
    if (streak <= 6) return { circle: 'bg-amber-400 text-white font-bold', highlight: 'bg-amber-100' };
    if (streak <= 13) return { circle: 'bg-red-400 text-white font-bold', highlight: 'bg-red-100' };
    return { circle: 'bg-red-500 text-white font-bold', highlight: 'bg-red-200' };
};


const MyJourneyPage: React.FC<MyJourneyPageProps> = ({ journalEntries, viewActivityDetail, setHeaderExtras, user }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  
  const today = new Date();
  const todayKey = formatDateToKey(today, user?.timezone);
  
  const activeDayInfo = useMemo(() => {
    const map = new Map<string, number>();
    journalEntries.forEach(entry => {
        const dateKey = formatDateToKey(new Date(entry.date), user?.timezone);
        const currentMax = map.get(dateKey) || 0;
        const entryStreak = entry.streakCount || 0;
        if (entryStreak >= currentMax) { 
            map.set(dateKey, entryStreak);
        }
    });
    return map;
  }, [journalEntries, user]);

  const activitiesForSelectedDay = useMemo(() => {
    if (!selectedDate) return [];
    const selectedKey = formatDateToKey(selectedDate, user?.timezone);
    return journalEntries
      .filter(entry => formatDateToKey(new Date(entry.date), user?.timezone) === selectedKey)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [journalEntries, selectedDate, user]);

  useEffect(() => {
    setHeaderExtras(null);
  }, [setHeaderExtras]);

  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const renderDays = () => {
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`blank-${i}`} className="h-14"></div>);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateKey = formatDateToKey(date, user?.timezone);
      const isToday = dateKey === todayKey;
      const hasActivity = activeDayInfo.has(dateKey);
      const isSelected = selectedDate ? formatDateToKey(selectedDate, user?.timezone) === dateKey : false;
      
      const prevDate = new Date(year, month, day - 1);
      const hasPrevActivity = activeDayInfo.has(formatDateToKey(prevDate, user?.timezone));
      const isStartOfWeek = date.getDay() === 0;

      const nextDate = new Date(year, month, day + 1);
      const hasNextActivity = activeDayInfo.has(formatDateToKey(nextDate, user?.timezone));
      const isEndOfWeek = date.getDay() === 6;

      const streakCount = activeDayInfo.get(dateKey) || 0;
      const { circle: circleColor, highlight: highlightColor } = getStreakColors(streakCount);

      const isStartOfStreak = hasActivity && (!hasPrevActivity || isStartOfWeek);
      const isEndOfStreak = hasActivity && (!hasNextActivity || isEndOfWeek);

      let dayCircleClasses = `relative z-10 flex items-center justify-center w-12 h-12 rounded-full transition-colors duration-200 cursor-pointer `;
      let highlightElement = null;

      if (isSelected) {
        dayCircleClasses += "bg-[#b08047] text-white font-bold ring-2 ring-offset-2 ring-[#b08047] ";
      } else if (hasActivity) {
        dayCircleClasses += circleColor;
        
        let highlightClasses = `absolute h-12 -z-10 ${highlightColor} `;
        if (isStartOfStreak && isEndOfStreak) {
            highlightClasses += 'w-12 rounded-full';
        } else if (isStartOfStreak) {
            highlightClasses += 'left-1/2 w-1/2 rounded-l-full';
        } else if (isEndOfStreak) {
            highlightClasses += 'right-1/2 w-1/2 rounded-r-full';
        } else { // Middle of a streak
            highlightClasses += 'w-full';
        }
        highlightElement = <div className={highlightClasses}></div>;

      } else if (isToday) {
         dayCircleClasses += "bg-[#ceb792] text-white font-bold ";
      } else {
        dayCircleClasses += "text-[#202020] hover:bg-[#f4f1ed] ";
      }

      days.push(
        <div key={day} className="relative flex items-center justify-center h-14" onClick={() => setSelectedDate(date)}>
          {highlightElement}
          <div className={dayCircleClasses}>
            {day}
          </div>
        </div>
      );
    }
    return days;
  };

  return (
    <div className="h-full overflow-y-auto">
        <div className="p-4 md:p-8 max-w-2xl mx-auto pb-20">
            <h1 className="text-3xl text-[#202020] mb-2">My Journey</h1>
            <p className="text-[#202020]/70 mb-6">Look back on your progress, reflections, and conversations.</p>
            
            <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-md">
                <div className="flex items-center justify-between mb-4">
                <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-[#f4f1ed] text-[#b08047] transition-colors">
                    <ChevronLeftIcon className="h-6 w-6" />
                </button>
                <h2 className="text-xl text-center text-[#202020]">
                    {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </h2>
                <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-[#f4f1ed] text-[#b08047] transition-colors">
                    <ChevronRightIcon className="h-6 w-6" />
                </button>
                </div>
                
                <div className="grid grid-cols-7 gap-1 text-center font-semibold text-xs text-[#202020]/50 mb-2">
                {daysOfWeek.map(day => <div key={day}>{day}</div>)}
                </div>
                
                <div className="grid grid-cols-7">
                {renderDays()}
                </div>
            </div>
            
            {selectedDate && (
                <div className="mt-8">
                    <h2 className="text-xl text-[#202020] mb-4">
                        Activities for {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </h2>
                    {activitiesForSelectedDay.length > 0 ? (
                        <div className="space-y-3">
                            {activitiesForSelectedDay.map(entry => (
                                <button key={entry.id} onClick={() => viewActivityDetail(entry)} className="flex items-center justify-between w-full bg-white p-4 rounded-xl shadow-md hover:shadow-lg hover:bg-gray-50 transition-all duration-300 text-left">
                                    <div>
                                        <h3 className="font-semibold text-[#b08047]">{getActivityTitle(entry)}</h3>
                                        <p className="text-sm text-[#202020]/70 mt-1 italic line-clamp-1">"{entry.summary}"</p>
                                    </div>
                                    <ChevronRightIcon className="h-6 w-6 text-[#ceb792] flex-shrink-0" />
                                </button>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-[#202020]/60 py-6">No activities recorded for this day.</p>
                    )}
                </div>
            )}
        </div>
    </div>
  );
};

export default MyJourneyPage;