import React, { useState, useLayoutEffect } from 'react';
import { Logo } from './Icons';

interface OnboardingStep {
  elementId: string;
  title: string;
  description: string;
  position: 'top' | 'bottom';
}

const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    elementId: 'footer-home',
    title: 'Home',
    description: 'Your starting point. Return here anytime to see your dashboard and main navigation.',
    position: 'top',
  },
  {
    elementId: 'footer-chat_menu',
    title: 'Chat with HopeAI',
    description: 'Start a conversation for support, prayer, or to explore faith-based coaching flows.',
    position: 'top',
  },
  {
    elementId: 'footer-library',
    title: 'Library',
    description: 'Find curated devotionals and guided prayers for any season of your life.',
    position: 'top',
  },
  {
    elementId: 'footer-journal',
    title: 'Today\'s Reflection',
    description: 'Journal with guided prompts to reflect on your day and grow closer to God.',
    position: 'top',
  },
  {
    elementId: 'footer-my_journey',
    title: 'My Journey',
    description: 'Look back on your saved reflections, devotionals, and conversations in a calendar view.',
    position: 'top',
  },
  {
    elementId: 'header-streak',
    title: 'Your Streak',
    description: 'This tracks your consecutive days of activity, like journaling or completing a devotional.',
    position: 'bottom',
  },
  {
    elementId: 'header-profile',
    title: 'Profile & Settings',
    description: 'Update your profile, adjust voice chat settings, and access app information here.',
    position: 'bottom',
  },
];


const OnboardingGuide: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [stepIndex, setStepIndex] = useState(0);
    const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
    const [tourStarted, setTourStarted] = useState(false);

    const currentStep = ONBOARDING_STEPS[stepIndex];
    const isLastStep = stepIndex === ONBOARDING_STEPS.length - 1;
    
    useLayoutEffect(() => {
        if (!currentStep || !tourStarted) return;

        const findElement = () => {
          const element = document.getElementById(currentStep.elementId);
          if (element) {
              setTargetRect(element.getBoundingClientRect());
          } else {
              setTimeout(findElement, 100);
          }
        };
        
        findElement();

        const handleResize = () => {
            const element = document.getElementById(currentStep.elementId);
            if (element) {
                setTargetRect(element.getBoundingClientRect());
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [stepIndex, currentStep, tourStarted]);

    const handleNext = () => {
        if (isLastStep) {
            onComplete();
        } else {
            setStepIndex(prev => prev + 1);
        }
    };
    
    const highlightStyle: React.CSSProperties = targetRect ? {
        position: 'absolute',
        top: `${targetRect.top - 4}px`,
        left: `${targetRect.left - 4}px`,
        width: `${targetRect.width + 8}px`,
        height: `${targetRect.height + 8}px`,
        boxShadow: '0 0 0 9999px rgba(32, 32, 32, 0.7)',
        borderRadius: '12px',
        transition: 'all 0.3s ease-in-out',
        pointerEvents: 'none',
        zIndex: 9998,
    } : { display: 'none' };
    
    const cardStyle: React.CSSProperties = (() => {
        if (!targetRect) return { display: 'none' };

        const cardWidth = 288; // w-72 from tailwind (18rem * 16px/rem)
        const viewportPadding = 16; // 1rem

        // Ideal left position for the card, to center it on the target element
        let left = targetRect.left + (targetRect.width / 2) - (cardWidth / 2);

        // Clamp the left position to stay within the viewport with some padding
        left = Math.max(viewportPadding, left);
        left = Math.min(left, window.innerWidth - cardWidth - viewportPadding);

        const verticalPosition = currentStep.position === 'top' 
            ? { bottom: `${window.innerHeight - targetRect.top + 16}px` } 
            : { top: `${targetRect.bottom + 16}px` };

        return {
            position: 'absolute',
            left: `${left}px`,
            ...verticalPosition,
        };
    })();


    if (!tourStarted) {
      return (
            <div className="fixed inset-0 bg-black/70 z-[9999] flex flex-col items-center justify-center text-white p-4 text-center antialiased">
                <Logo sizeClass="text-5xl" />
                <h2 className="text-2xl mt-4">Welcome to HopeAI!</h2>
                <p className="mt-2 text-white/80 max-w-sm">Let's take a quick tour of the features that will support you on your journey.</p>
                <div className="mt-8 flex space-x-4">
                  <button 
                    onClick={onComplete}
                    className="px-6 py-2 bg-transparent border border-white/50 text-white/80 font-semibold rounded-full hover:bg-white/10 transition-colors"
                  >
                      Skip Tour
                  </button>
                  <button 
                    onClick={() => setTourStarted(true)} 
                    className="px-6 py-2 bg-white text-[#b08047] font-bold rounded-full shadow-lg hover:bg-gray-200 transition-colors"
                  >
                      Start Tour
                  </button>
                </div>
            </div>
      );
    }
    
    if (!targetRect) {
        return <div className="fixed inset-0 bg-black/70 z-[9999] flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div></div>;
    }


    return (
        <div className="fixed inset-0 z-[9997]">
            {/* The highlight effect */}
            <div style={highlightStyle} />

            {/* The info card */}
            <div style={cardStyle} className="w-72 bg-white p-4 rounded-xl shadow-2xl z-[9999] transition-all duration-300">
                <h3 className="text-lg font-bold text-[#b08047]">{currentStep.title}</h3>
                <p className="mt-2 text-sm text-[#202020]/80">{currentStep.description}</p>
                <div className="mt-4 flex justify-between items-center">
                    <button onClick={onComplete} className="text-xs text-gray-500 hover:underline">Skip</button>
                    <button 
                      onClick={handleNext}
                      className="px-5 py-1.5 bg-[#b08047] text-white text-sm font-semibold rounded-full shadow-md hover:bg-[#a06037] transition-colors"
                    >
                        {isLastStep ? 'Finish' : 'Next'}
                    </button>
                </div>
                <div className="flex justify-center mt-3 space-x-1.5">
                    {ONBOARDING_STEPS.map((_, index) => (
                        <div key={index} className={`w-2 h-2 rounded-full ${index === stepIndex ? 'bg-[#b08047]' : 'bg-gray-300'}`}></div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default OnboardingGuide;
