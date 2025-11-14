
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Chat, GoogleGenAI } from '@google/genai';
import { Logo, MenuIcon, CloseIcon, ChevronLeftIcon, InfoIcon, ChevronRightIcon, FlameIcon, RefreshIcon } from './components/Icons';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import ChatPage from './pages/ChatPage';
import CalendarPage from './pages/CalendarPage';
import HomePage from './pages/HomePage';
import ChatMenuPage from './pages/ChatMenuPage';
import JournalPage from './pages/JournalPage';
import PastEntriesPage from './pages/PastEntriesPage';
import LibraryPage from './pages/LibraryPage';
import DevotionalPlayerPage from './pages/DevotionalPlayerPage';
import ActivityDetailPage from './pages/ActivityDetailPage';
import OnboardingGuide from './components/OnboardingGuide';
import type { Devotional, DevotionalProgress, DevotionalSeries } from './data/devotionals';
import { devotionalSeries } from './data/devotionals';
import type { TranscriptEntry, JournalEntry, HopeTrackerAnswers, ReflectionAnswers, DevotionalReflection, PrayerReflection, User, StreakData, DailyActivity } from './types';

const OrientationPage: React.FC<{ onComplete: (user: User) => void, onShowPrivacy: () => void }> = ({ onComplete, onShowPrivacy }) => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [profilePicture, setProfilePicture] = useState<string | null>(null);
    const [timezone, setTimezone] = useState('');
    const [timezones, setTimezones] = useState<string[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        try {
            // FIX: Cast Intl to any to bypass TypeScript error for `supportedValuesOf`, as it may not be in default TS libs. The surrounding try/catch handles runtime errors.
            const supportedTimezones = (Intl as any).supportedValuesOf('timeZone');
            setTimezones(supportedTimezones);
            const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
            if (supportedTimezones.includes(userTimezone)) {
                setTimezone(userTimezone);
            } else if (supportedTimezones.length > 0) {
                setTimezone(supportedTimezones[0]);
            }
        } catch (e) {
            console.warn("Timezone API not supported, falling back.");
            const fallbackTimezones = ["UTC", "America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "Europe/London", "Europe/Paris"];
            setTimezones(fallbackTimezones);
            setTimezone("UTC");
        }
    }, []);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (loadEvent) => {
                setProfilePicture(loadEvent.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (firstName.trim() && lastName.trim() && email.trim() && timezone) {
            onComplete({ firstName, lastName, email, profilePicture: profilePicture || undefined, timezone });
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
                <div className="flex justify-center mb-6">
                    <Logo sizeClass="text-5xl" />
                </div>
                <h1 className="text-2xl font-bold text-center text-[#202020] mb-2">Welcome to HopeAI</h1>
                <p className="text-center text-sm text-[#202020]/70 mb-6">Let's personalize your experience.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex flex-col items-center space-y-3 pt-2 pb-2">
                        <div 
                            className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden cursor-pointer border-2 border-dashed border-gray-300 hover:border-[#b08047] transition-colors"
                            onClick={() => fileInputRef.current?.click()}
                            role="button"
                            aria-label="Upload profile picture"
                        >
                            {profilePicture ? (
                                <img src={profilePicture} alt="Profile preview" className="w-full h-full object-cover" />
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="text-sm font-semibold text-[#b08047] hover:underline"
                        >
                            Upload Photo (Optional)
                        </button>
                        <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="firstName" className="block text-sm font-medium text-[#202020]">First Name</label>
                            <input type="text" id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#b08047] focus:border-[#b08047]" />
                        </div>
                        <div>
                            <label htmlFor="lastName" className="block text-sm font-medium text-[#202020]">Last Name</label>
                            <input type="text" id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#b08047] focus:border-[#b08047]" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-[#202020]">Email</label>
                        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#b08047] focus:border-[#b08047]" />
                    </div>
                     <div>
                        <label htmlFor="timezone" className="block text-sm font-medium text-[#202020]">Timezone</label>
                        <select id="timezone" value={timezone} onChange={(e) => setTimezone(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#b08047] focus:border-[#b08047]">
                            <option value="" disabled>Select your timezone</option>
                            {timezones.map(tz => <option key={tz} value={tz}>{tz}</option>)}
                        </select>
                    </div>
                    <div className="pt-4 text-center">
                        <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-lg text-sm font-semibold text-white bg-[#b08047] hover:bg-[#a06037] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#b08047]">
                            Get Started
                        </button>
                        <p className="text-xs text-gray-500 mt-3">
                            Your information is used only to personalize your experience. 
                            <button type="button" onClick={onShowPrivacy} className="underline text-[#b08047] ml-1 font-semibold">View our Privacy Policy.</button>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

const SettingsPage: React.FC<{
    user: User;
    onUpdateUser: (user: User) => void;
    setActivePage: (page: string) => void;
}> = ({
    user,
    onUpdateUser,
    setActivePage,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editedUser, setEditedUser] = useState(user);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setEditedUser(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (loadEvent) => {
                setEditedUser(prev => ({ ...prev, profilePicture: loadEvent.target?.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        onUpdateUser(editedUser);
        setIsEditing(false);
    };

    return (
        <div className="p-4 md:p-8 max-w-2xl mx-auto h-full overflow-y-auto pb-20">
            <h1 className="text-3xl text-[#202020] mb-6">Settings</h1>

            <div className="bg-white p-6 rounded-2xl shadow-md">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl text-[#202020]">Account Information</h2>
                    {!isEditing && (
                        <button onClick={() => setIsEditing(true)} className="text-sm font-semibold text-[#b08047] hover:underline">Edit</button>
                    )}
                </div>

                <div className="space-y-4">
                     <div className="flex items-center space-x-4">
                        <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                            {editedUser.profilePicture ? (
                                <img src={editedUser.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                            )}
                        </div>
                        {isEditing && (
                            <div>
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="px-4 py-2 bg-white border border-[#ceb792] text-sm text-[#b08047] font-semibold rounded-full hover:bg-[#f4f1ed] transition-colors"
                                >
                                    Change Photo
                                </button>
                                <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
                            </div>
                        )}
                    </div>
                    <div>
                        <label className="text-xs text-[#202020]/70">First Name</label>
                        {isEditing ? (
                            <input name="firstName" value={editedUser.firstName} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#b08047] focus:border-[#b08047]" />
                        ) : (
                            <p className="text-lg text-[#202020]">{user.firstName}</p>
                        )}
                    </div>
                     <div>
                        <label className="text-xs text-[#202020]/70">Last Name</label>
                        {isEditing ? (
                            <input name="lastName" value={editedUser.lastName} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#b08047] focus:border-[#b08047]" />
                        ) : (
                            <p className="text-lg text-[#202020]">{user.lastName}</p>
                        )}
                    </div>
                    <div>
                        <label className="text-xs text-[#202020]/70">Email</label>
                        {isEditing ? (
                            <input type="email" name="email" value={editedUser.email} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#b08047] focus:border-[#b08047]" />
                        ) : (
                            <p className="text-lg text-[#202020]">{user.email}</p>
                        )}
                    </div>
                     <div>
                        <label className="text-xs text-[#202020]/70">Timezone</label>
                        <p className="text-lg text-[#202020]">{user.timezone}</p>
                        {isEditing && <p className="text-xs text-gray-500 mt-1">Timezone cannot be changed after initial setup.</p>}
                    </div>
                    {isEditing && (
                        <div className="flex space-x-4 pt-2">
                            <button onClick={handleSave} className="px-4 py-2 bg-[#b08047] text-white font-semibold rounded-full hover:bg-[#a06037]">Save Changes</button>
                            <button onClick={() => { setIsEditing(false); setEditedUser(user); }} className="px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded-full hover:bg-gray-300">Cancel</button>
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-8 bg-white p-6 rounded-2xl shadow-md">
                 <h2 className="text-xl text-[#202020] mb-4">Legal & Information</h2>
                 <div className="space-y-2">
                    <button onClick={() => setActivePage('DISCLAIMER')} className="flex justify-between items-center w-full text-left p-3 rounded-lg hover:bg-[#f4f1ed]">
                        <span className="font-semibold text-[#202020]">Disclaimer</span>
                        <ChevronRightIcon className="h-5 w-5 text-gray-400" />
                    </button>
                     <button onClick={() => setActivePage('PRIVACY_POLICY')} className="flex justify-between items-center w-full text-left p-3 rounded-lg hover:bg-[#f4f1ed]">
                        <span className="font-semibold text-[#202020]">Privacy Policy</span>
                        <ChevronRightIcon className="h-5 w-5 text-gray-400" />
                    </button>
                     <button onClick={() => setActivePage('TERMS_OF_SERVICE')} className="flex justify-between items-center w-full text-left p-3 rounded-lg hover:bg-[#f4f1ed]">
                        <span className="font-semibold text-[#202020]">Terms of Service</span>
                        <ChevronRightIcon className="h-5 w-5 text-gray-400" />
                    </button>
                 </div>
            </div>
        </div>
    );
};


const DisclaimerPage: React.FC = () => (
    <div className="h-full overflow-y-auto p-4 md:p-8 max-w-3xl mx-auto text-sm text-[#202020]/80 leading-relaxed pb-20">
        <h2 className="text-2xl md:text-3xl text-[#202020] mb-4">Disclaimer</h2>
        <div className="space-y-4">
            <p>HopeAI and all content provided by Brand New Hope Coaching are intended for educational, spiritual, and informational purposes only. Our services, including the HopeAI app, devotionals, and coaching programs, are designed to offer faith-based encouragement and support for emotional and mental well-being.</p>
            
            <h3 className="text-xl text-[#202020] pt-4">Not a Substitute for Professional Advice</h3>
            <p>The information and guidance provided through HopeAI are not a substitute for professional medical advice, diagnosis, treatment, psychotherapy, or counseling. HopeAI is a coaching companion, not a licensed therapist or medical professional.</p>
            <p>Always seek the advice of your physician, psychiatrist, therapist, or other qualified mental health provider with any questions you may have regarding a medical or psychological condition. Never disregard professional medical advice or delay in seeking it because of something you have read or experienced in the HopeAI app.</p>

            <h3 className="text-xl text-[#202020] pt-4">In Case of Crisis</h3>
            <p className="font-semibold">If you are in a crisis, experiencing suicidal thoughts, or believe you may have a medical or mental health emergency, please call 911 or your local emergency number immediately.</p>
            <p>HopeAI is not a crisis intervention service. For immediate support, you can also contact the National Suicide Prevention Lifeline by calling or texting <a href="tel:988" className="font-semibold text-[#b08047] underline hover:text-[#a06037]">988</a> in the US & Canada or find a helpline at <a href="https://findahelpline.com/" target="_blank" rel="noopener noreferrer" className="text-[#b08047] font-semibold underline hover:text-[#a06037]">https://findahelpline.com/</a>.</p>

            <h3 className="text-xl text-[#202020] pt-4">Use of Generative AI</h3>
            <p>HopeAI utilizes generative artificial intelligence (AI) to provide responses. While we strive to ensure the content is encouraging, biblically aligned, and helpful, the responses are generated by a machine and not by a human coach or counselor. You are responsible for how you interpret and apply the information provided.</p>
            
            <h3 className="text-xl text-[#202020] pt-4">Limitation of Liability</h3>
            <p>By using HopeAI, you agree that Brand New Hope Coaching and its affiliates are not liable for any decisions you make or actions you take in reliance upon any information provided through the app. You assume full responsibility for your well-being and any outcomes that may result from your use of this service.</p>
        </div>
        <div className="mt-8 pt-4 border-t border-[#ceb792]/50 text-xs text-center text-[#202020]/60">
            <p>© 2025 Brand New Hope Coaching. All rights reserved.</p>
            <p>HopeAI is the copyrighted property of Cari Barney — Brand New Hope Coaching.</p>
        </div>
    </div>
);

const PrivacyPolicyPage: React.FC = () => (
    <div className="h-full overflow-y-auto p-4 md:p-8 max-w-3xl mx-auto text-sm text-[#202020]/80 leading-relaxed pb-20">
        <h2 className="text-2xl md:text-3xl text-[#202020] mb-4">Privacy Policy for HopeAI</h2>
        <div className="space-y-2 mb-6 text-xs bg-white/50 p-4 rounded-lg">
            <p><strong>Effective Date:</strong> November 2025</p>
            <p><strong>Owner:</strong> Brand New Hope Coaching</p>
            <p><strong>Contact:</strong> <a href="https://beacons.ai/brandnewhopecoaching" target="_blank" rel="noopener noreferrer" className="text-[#b08047] underline">beacons.ai/brandnewhopecoaching</a> | <a href="mailto:info@brandnewhope.net" className="text-[#b08047] underline">info@brandnewhope.net</a></p>
        </div>

        <div className="space-y-6">
            <div>
                <h3 className="text-xl text-[#202020] mb-2">1. Scope of This Privacy Policy</h3>
                <p>This Privacy Policy explains how Brand New Hope Coaching (“we,” “us,” or “our”) collects, uses, and protects your personal information when you use the HopeAI app (the “App”). Our mission is to provide a secure, faith-based digital companion that supports your emotional and spiritual well-being while keeping your privacy fully protected.</p>
            </div>
            
            <div>
                <h3 className="text-xl text-[#202020] mb-2">2. A Privacy-First Commitment</h3>
                <p className="mb-4">The app has been architected from the ground up with a “privacy-first” approach. We believe your reflections, prayers, and personal insights are sacred—and they should remain yours alone. Here’s how we ensure your personal information remains secure and private:</p>
                <div className="pl-4 space-y-4">
                    <div>
                        <h4 className="font-bold text-[#202020]">1. Your Data Stays on Your Device</h4>
                        <p className="mt-1">All personal and sensitive information is stored using localStorage, a secure browser feature that acts like a private database on your device. This includes:</p>
                        <ul className="list-disc list-inside mt-2 space-y-1">
                            <li><strong>Your User Profile:</strong> first name, last name, email, profile picture, and timezone.</li>
                            <li><strong>Your Journal Entries:</strong> all Hope Tracker answers, reflections, and summaries.</li>
                            <li><strong>Your Activity:</strong> devotional progress, chat transcripts saved to your journey, and streak data.</li>
                        </ul>
                        <p className="mt-2">Because this data is stored locally, it never leaves your phone, tablet, or computer. We do not have a server to collect, view, or store your information. It is yours and yours alone.</p>
                    </div>
                    <div>
                        <h4 className="font-bold text-[#202020]">2. Interactions with the AI Are Private</h4>
                        <p className="mt-1">For the HopeAI Chat feature to function, your conversation prompts are sent securely to the Google Gemini API to generate real-time responses. These interactions are handled with strict privacy controls:</p>
                        <ul className="list-disc list-inside mt-2 space-y-1">
                            <li><strong>No AI Training:</strong> The prompts and responses are not used to train or improve Google’s AI models. Your conversations, reflections, and prayers are not shared, analyzed, or repurposed.</li>
                            <li><strong>Ephemeral Data Use:</strong> The data is processed only to generate your immediate response and is not logged, stored, or reviewed by Brand New Hope Coaching.</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-[#202020]">3. Transparency in Our Policy</h4>
                        <p className="mt-1">This privacy commitment is reflected throughout this document and formalized under Section 4: “Local Data Storage and AI Use.” Specifically:</p>
                        <blockquote className="mt-2 pl-4 border-l-4 border-[#ceb792] italic">
                            “Any personal reflections, journaling entries, or messages you provide within the HopeAI app are stored locally on your device for your personal use only. We do not collect, store, or have access to your private entries. Your data is not used to train or improve any AI models.”
                        </blockquote>
                    </div>
                </div>
            </div>

            <div>
                <h3 className="text-xl text-[#202020] mb-2">3. Personal Information We Collect</h3>
                <p>We collect limited personal information to enhance your user experience, such as:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Basic account details (if provided): name, email address, and timezone.</li>
                    <li>Voluntary profile content (e.g., profile photo).</li>
                    <li>Device type and app version (for basic functionality and troubleshooting).</li>
                </ul>
                <p className="mt-2">We do not collect sensitive personal data (such as health information or religious affiliation) unless you voluntarily provide it in your reflections—which, again, remain stored locally on your device only.</p>
            </div>

            <div>
                <h3 className="text-xl text-[#202020] mb-2">4. Local Data Storage and AI Use</h3>
                <p>Your privacy is our top priority.</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>All reflections, journaling entries, and chat transcripts are stored locally on your device.</li>
                    <li>We do not access, transmit, or retain this information on external servers.</li>
                    <li>AI-generated responses are powered by Google Gemini under strict privacy safeguards.</li>
                    <li>No data is used to train or improve any AI models.</li>
                    <li>You maintain full ownership and control over your data at all times.</li>
                </ul>
            </div>

            <div>
                <h3 className="text-xl text-[#202020] mb-2">5. Automatic Data Collection</h3>
                <p>To maintain basic app functionality, we may collect limited technical data such as:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Anonymous usage analytics (e.g., app version, error logs).</li>
                    <li>Performance metrics to ensure stability and updates.</li>
                </ul>
                <p className="mt-2">This information does not identify you personally and is never linked to your private reflections or journal data.</p>
            </div>

            <div>
                <h3 className="text-xl text-[#202020] mb-2">6. How We Use Personal Information</h3>
                <p>We use the limited information we do collect to:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Operate and improve app performance and features.</li>
                    <li>Provide user support and troubleshoot issues.</li>
                    <li>Communicate essential app updates and feature enhancements.</li>
                </ul>
                <p className="mt-2">We never sell, rent, or share your personal data with third parties for marketing purposes.</p>
            </div>

            <div>
                <h3 className="text-xl text-[#202020] mb-2">7. How We Share Your Personal Information</h3>
                <p>We do not share your personal information except as required by law or as necessary to operate the app (e.g., through secure third-party service providers such as Google Gemini, which processes your chat prompts). All data interactions comply with strict confidentiality and privacy standards.</p>
            </div>
            
            <div>
                <h3 className="text-xl text-[#202020] mb-2">8. Your Personal Information Rights and Choices</h3>
                <p>You have full control over your data within HopeAI.</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>You may delete or reset your data at any time by clearing your app’s storage.</li>
                    <li>You may choose to uninstall the app at any point, which removes all locally stored data from your device.</li>
                    <li>Because your data is never uploaded to a server, there is nothing for us to access, retrieve, or delete remotely.</li>
                </ul>
            </div>
            
            <div>
                <h3 className="text-xl text-[#202020] mb-2">9. Data Security and Storage</h3>
                <p>We implement strong data security measures through secure local storage and encryption protocols. Since your data never leaves your device, the risk of unauthorized access is minimized. However, please remember to protect your device with a secure password and keep your software updated to maintain privacy protection.</p>
            </div>
            
            <div>
                <h3 className="text-xl text-[#202020] mb-2">10. Services Not Intended for Minors</h3>
                <p>HopeAI is designed for users aged 18 and older. We do not knowingly collect or store personal data from minors. If we learn that information from a child has been inadvertently submitted, it will be deleted immediately.</p>
            </div>
            
            <div>
                <h3 className="text-xl text-[#202020] mb-2">11. Contact Us</h3>
                <p>If you have any questions, concerns, or feedback about this Privacy Policy or your data, please contact us at:</p>
                <ul className="list-none mt-2 space-y-1">
                    <li>📧 <a href="mailto:info@brandnewhope.net" className="text-[#b08047] underline">info@brandnewhope.net</a></li>
                    <li>🌐 <a href="https://beacons.ai/brandnewhopecoaching" target="_blank" rel="noopener noreferrer" className="text-[#b08047] underline">beacons.ai/brandnewhopecoaching</a></li>
                </ul>
                <p className="mt-2">We value your trust and will always respond with transparency and care.</p>
            </div>

            <div>
                <h3 className="text-xl text-[#202020] mb-2">12. Updates to This Privacy Policy</h3>
                <p>We reserve the right to modify or update this Privacy Policy at any time to reflect improvements to our app, security standards, or legal requirements. Any significant changes will be communicated through in-app notifications or our website. Your continued use of HopeAI after updates indicates your acceptance of the revised policy.</p>
            </div>
            
            <div className="mt-8 pt-4 border-t border-[#ceb792]/50 text-xs text-center text-[#202020]/60">
                <p>© 2025 Brand New Hope Coaching. All rights reserved.</p>
                <p>HopeAI is the copyrighted property of Cari Barney — Brand New Hope Coaching.</p>
            </div>
        </div>
    </div>
);


const TermsOfServicePage: React.FC = () => (
    <div className="h-full overflow-y-auto p-4 md:p-8 max-w-3xl mx-auto text-sm text-[#202020]/80 leading-relaxed pb-20">
        <h2 className="text-2xl md:text-3xl text-[#202020] mb-4">Terms of Service</h2>
        <div className="space-y-2 mb-6 text-xs">
            <p><strong>Effective Date:</strong> November 8, 2025</p>
            <p><strong>Last Updated:</strong> November 8, 2025</p>
        </div>
        <div className="space-y-4">
            <p>Welcome to HopeAI, a product and service provided by Brand New Hope Coaching (“we,” “us,” or “our”). These Terms of Service (“Terms”) govern your access to and use of the HopeAI app, our website (<a href="https://beacons.ai/brandnewhopecoaching" target="_blank" rel="noopener noreferrer" className="text-[#b08047] underline">beacons.ai/brandnewhopecoaching</a>), and any related programs, courses, or digital services we provide (collectively, the “Services”).</p>
            <p>By using our Services, you agree to these Terms. Please read them carefully before using the HopeAI app or any content offered by Brand New Hope Coaching.</p>

            <h3 className="text-xl text-[#202020] pt-4">1. Brand New Hope’s Services</h3>
            <p>Brand New Hope Coaching provides educational, faith-based, and personal growth resources designed to support emotional, mental, and spiritual wellness. Our Services include the HopeAI app, Hope Reset, Hope Renewed, and other digital tools, coaching programs, and downloadable content intended for personal use and spiritual encouragement.</p>
            <p>The HopeAI app is a guided companion that blends faith-based principles and generative AI to provide encouragement, reflection prompts, and biblical insight. It is not a substitute for licensed counseling or medical care.</p>

            <h3 className="text-xl text-[#202020] pt-4">2. Disclaimer: No Medical or Professional Advice</h3>
            <p>The information and advice provided through HopeAI and all Brand New Hope Coaching services are for educational and spiritual support purposes only. They are not intended to diagnose, treat, cure, or prevent any medical, psychological, or mental health condition.</p>
            <p>No material within HopeAI or Brand New Hope Coaching content should be used as a substitute for professional medical advice, psychotherapy, counseling, diagnosis, or treatment. Always seek the advice of your physician, licensed counselor, therapist, or other qualified healthcare provider regarding any questions or concerns about your physical, emotional, or mental health.</p>
            <p>If you are in crisis or experiencing thoughts of self-harm, please contact a local mental health professional or emergency service immediately.</p>

            <h3 className="text-xl text-[#202020] pt-4">3. Use of Generative AI</h3>
            <p>The HopeAI app utilizes generative artificial intelligence (“AI”) to create faith-based reflections, prayers, devotionals, and wellness insights based on your prompts or selections. While we strive for accuracy and relevance, responses are generated by AI technology and not written or reviewed by a licensed mental health professional.</p>
            <p>By using HopeAI, you acknowledge and understand that:</p>
            <ul className="list-disc list-inside ml-4">
                <li>AI-generated content is for personal inspiration and reflection only.</li>
                <li>AI responses are not medical, legal, or professional advice.</li>
                <li>You are solely responsible for how you interpret and apply the information provided.</li>
            </ul>

            <h3 className="text-xl text-[#202020] pt-4">4. Fees and Payments</h3>
            <p>Certain features, programs, or downloads offered through Brand New Hope Coaching may require payment. All fees and prices are clearly disclosed before purchase. Payments are processed through secure third-party payment providers. By completing a purchase, you agree to the applicable pricing and billing terms.</p>
            <p>All sales for digital products, downloads, and app access are final and non-refundable, unless otherwise required by law.</p>

            <h3 className="text-xl text-[#202020] pt-4">5. Privacy and Data</h3>
            <p>Your privacy is important to us. Our collection and use of personal information are governed by our Privacy Policy.</p>
            <p>In brief:</p>
             <ul className="list-disc list-inside ml-4">
                <li>Any personal reflections or journal entries within the HopeAI app are stored locally on your device for your personal use only.</li>
                <li>We do not collect, store, or access your in-app reflections.</li>
                <li>Your information is not shared with third parties or used to train AI models.</li>
            </ul>
            <p>For details, please review the full Privacy Policy.</p>

            <h3 className="text-xl text-[#202020] pt-4">6. User Content and Proprietary Rights</h3>
            <p>You may input reflections, prayers, or journal entries (“User Content”) within the HopeAI app. You retain ownership of your User Content.</p>
            <p>However:</p>
            <ul className="list-disc list-inside ml-4">
                <li>You grant Brand New Hope Coaching a limited, non-exclusive license to use anonymized or aggregated usage data solely for improving user experience and app performance.</li>
                <li>You may not reproduce, distribute, or publicly share any proprietary content, code, or materials from the HopeAI app without written permission from Brand New Hope Coaching.</li>
            </ul>
            <p>All trademarks, service marks, and copyrighted materials in the HopeAI app and Brand New Hope Coaching programs remain the property of Brand New Hope Coaching.</p>
        
            <h3 className="text-xl text-[#202020] pt-4">7. Prohibited Uses</h3>
            <p>You agree not to use the HopeAI app or Brand New Hope Coaching Services to:</p>
            <ul className="list-disc list-inside ml-4">
                <li>Upload or share unlawful, harmful, or offensive material.</li>
                <li>Attempt to access or interfere with the app’s functionality or security.</li>
                <li>Misrepresent yourself or impersonate another person.</li>
                <li>Use the Services for commercial purposes, redistribution, or resale.</li>
                <li>Attempt to reverse-engineer, copy, or modify any part of the app or its content.</li>
            </ul>
            <p>Violation of these Terms may result in the suspension or termination of your access.</p>

            <h3 className="text-xl text-[#202020] pt-4">8. Limitation of Liability</h3>
            <p>To the fullest extent permitted by law, Brand New Hope Coaching and its affiliates, officers, and representatives are not liable for any direct, indirect, incidental, consequential, or special damages arising from:</p>
            <ul className="list-disc list-inside ml-4">
                <li>Your use or inability to use the HopeAI app or any related Services;</li>
                <li>Reliance on AI-generated or coaching-related content;</li>
                <li>Technical issues, data loss, or unauthorized access.</li>
            </ul>
            <p>All Services are provided on an “as is” and “as available” basis, without warranties of any kind. You assume full responsibility for how you use the information provided.</p>

            <h3 className="text-xl text-[#202020] pt-4">9. Miscellaneous Terms</h3>
            <p><strong>Governing Law:</strong> These Terms are governed by the laws of the State of Florida, without regard to its conflict of law principles.</p>
            <p><strong>Severability:</strong> If any provision of these Terms is found invalid or unenforceable, the remaining provisions remain in full effect.</p>
            <p><strong>No Waiver:</strong> Our failure to enforce any right or provision under these Terms does not constitute a waiver of future enforcement.</p>
            <p><strong>Modification:</strong> We reserve the right to modify or update these Terms at any time. Updates will be posted with an updated effective date. Your continued use of HopeAI after such changes signifies your acceptance of the revised Terms.</p>
            
            <h3 className="text-xl text-[#202020] pt-4">10. Contact Us</h3>
            <p>If you have questions about these Terms, please contact us:</p>
            <ul className="list-none mt-2 space-y-1">
                <li>Brand New Hope Coaching</li>
                <li>Website: <a href="https://beacons.ai/brandnewhopecoaching" target="_blank" rel="noopener noreferrer" className="text-[#b08047] underline">beacons.ai/brandnewhopecoaching</a></li>
                <li>Email: <a href="mailto:info@brandnewhope.net" className="text-[#b08047] underline">info@brandnewhope.net</a></li>
            </ul>
            
            <h3 className="text-xl text-[#202020] pt-4">11. Entire Agreement</h3>
            <p>This agreement contains the entire understanding between Brand New Hope Coaching and you concerning the matters addressed herein and supersedes all prior or contemporaneous communications, agreements, or understandings, whether written or oral.</p>
        </div>
        <div className="mt-8 pt-4 border-t border-[#ceb792]/50 text-xs text-center text-[#202020]/60">
            <p>© 2025 Brand New Hope Coaching. All rights reserved.</p>
            <p>HopeAI is the copyrighted property of Cari Barney — Brand New Hope Coaching.</p>
        </div>
    </div>
);


const getNextStreakState = (prevStreak: StreakData, activity: 'chat' | 'devotional' | 'reflection', tz?: string): StreakData => {
    const getTodayKey = (tz?: string): string => {
        try {
            return new Date().toLocaleDateString('en-CA', { timeZone: tz });
        } catch (e) {
            const d = new Date();
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        }
    };
    const getYesterdayKey = (tz?: string): string => {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        try {
            return yesterday.toLocaleDateString('en-CA', { timeZone: tz });
        } catch (e) {
            const d = yesterday;
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        }
    };

    const todayKey = getTodayKey(tz);
    const yesterdayKey = getYesterdayKey(tz);
    let newStreak = JSON.parse(JSON.stringify(prevStreak)); // Deep copy to avoid mutation issues

    if (newStreak.lastActivityDate === todayKey) {
        // Activity on the same day
        if (!newStreak.today[activity]) { // Only update if it's a new activity for today
            newStreak.today[activity] = true;
        }
    } else if (newStreak.lastActivityDate === yesterdayKey) {
        // New day, continuing streak
        newStreak.currentStreak += 1;
        newStreak.lastActivityDate = todayKey;
        newStreak.today = { chat: false, devotional: false, reflection: false };
        newStreak.today[activity] = true;
    } else {
        // New streak (gap of more than one day)
        newStreak.currentStreak = 1;
        newStreak.lastActivityDate = todayKey;
        newStreak.today = { chat: false, devotional: false, reflection: false };
        newStreak.today[activity] = true;
    }
    return newStreak;
};


const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [page, setPage] = useState('HOME');
  const [pageStack, setPageStack] = useState<string[]>(['HOME']);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [headerExtras, setHeaderExtras] = useState<React.ReactNode>(null);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [isSummarizing, setIsSummarizing] = useState(false);
  
  const [devotionalProgress, setDevotionalProgress] = useState<DevotionalProgress>({});
  const [activeDevotional, setActiveDevotional] = useState<{ series: DevotionalSeries, devotional: Devotional } | null>(null);

  const [transcripts, setTranscripts] = useState<TranscriptEntry[]>([]);
  const chatRef = useRef<Chat | null>(null);
  const [initialChatPrompt, setInitialChatPrompt] = useState<string | null>(null);

  const [activeActivityDetail, setActiveActivityDetail] = useState<JournalEntry | null>(null);

  const [streakData, setStreakData] = useState<StreakData>({ currentStreak: 0, lastActivityDate: '', today: { chat: false, devotional: false, reflection: false } });
  const [showPrivacyDuringOrientation, setShowPrivacyDuringOrientation] = useState(false);
  
  const [isOnboarding, setIsOnboarding] = useState(false);

  // Load data from localStorage on initial render
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('hopeAiUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      const storedEntries = localStorage.getItem('hopeAiJournalEntries');
      if (storedEntries) {
        setJournalEntries(JSON.parse(storedEntries).sort((a: JournalEntry, b: JournalEntry) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      }
      const storedProgress = localStorage.getItem('hopeAiDevotionalProgress');
      if (storedProgress) {
        setDevotionalProgress(JSON.parse(storedProgress));
      }
      const storedTranscripts = localStorage.getItem('hopeAiTranscripts');
      if (storedTranscripts) {
        const parsedTranscripts = JSON.parse(storedTranscripts);
        if (Array.isArray(parsedTranscripts) && parsedTranscripts.length > 0) {
          setTranscripts(parsedTranscripts);
        }
      }
      const storedStreak = localStorage.getItem('hopeAiStreakData');
      if(storedStreak) {
        const parsedStreak: StreakData = JSON.parse(storedStreak);
        
        const getTodayKey = (tz?: string) => new Date().toLocaleDateString('en-CA', { timeZone: tz });
        const getYesterdayKey = (tz?: string) => {
           const y = new Date();
           y.setDate(y.getDate() - 1);
           return y.toLocaleDateString('en-CA', { timeZone: tz });
        };
        
        const todayKey = getTodayKey(user?.timezone);
        // If the last activity was not today or yesterday, reset the streak
        if(parsedStreak.lastActivityDate !== todayKey && parsedStreak.lastActivityDate !== getYesterdayKey(user?.timezone)) {
            const resetStreak = { currentStreak: 0, lastActivityDate: '', today: { chat: false, devotional: false, reflection: false } };
            setStreakData(resetStreak);
            localStorage.setItem('hopeAiStreakData', JSON.stringify(resetStreak));
        } else if (parsedStreak.lastActivityDate !== todayKey) {
            // If last activity was yesterday, keep streak but reset today's activities
            const newDayStreak = { ...parsedStreak, today: { chat: false, devotional: false, reflection: false } };
            setStreakData(newDayStreak);
            localStorage.setItem('hopeAiStreakData', JSON.stringify(newDayStreak));
        } else {
            setStreakData(parsedStreak);
        }
      }

    } catch (error) {
      console.error("Failed to load data from localStorage", error);
    }
  }, [user?.timezone]); // Rerun if timezone changes

  const saveUser = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('hopeAiUser', JSON.stringify(newUser));
  };
  
  const handleNewUserSetup = (newUser: User) => {
    saveUser(newUser);
    setIsOnboarding(true);
  };
  
  const addJournalEntry = useCallback(async (
    trackerAnswers: HopeTrackerAnswers, 
    reflectionAnswers?: ReflectionAnswers
  ): Promise<JournalEntry | null> => {
    setIsSummarizing(true);
    
    const newStreakData = getNextStreakState(streakData, 'reflection', user?.timezone);
    let finalEntry: JournalEntry;

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const prompt = `Based on the following journal entry, write a gentle, encouraging, one-paragraph summary from a Christian coaching perspective. Reflect on what the user shared and offer a brief, hope-filled thought or scripture reference.
        - Overall feeling: ${trackerAnswers.overallFeeling}
        - Stress level: ${trackerAnswers.stressLevel}/10
        - Peace level: ${trackerAnswers.peaceLevel}/10
        - Emotions experienced: ${trackerAnswers.emotions}
        - One hard thing: ${trackerAnswers.hardThing}
        - One thing that brought peace/joy: ${trackerAnswers.peaceOrJoy}
        - A devotional truth: ${trackerAnswers.devotionalTruth}
        - How God's love was sensed: ${trackerAnswers.godsLove}
        - Thankful things: ${trackerAnswers.thankfulThings}
        - Growth: ${trackerAnswers.growth}
        ${reflectionAnswers ? `
        - Notice: ${reflectionAnswers.notice}
        - Understand: ${reflectionAnswers.understand}
        - Truth: ${reflectionAnswers.truth}
        - Renew: ${reflectionAnswers.renew}
        - Act: ${reflectionAnswers.act}` : ''}
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });
      const summary = response.text || "You've taken a beautiful step in reflection today. May God meet you in these thoughts and continue to guide your heart toward His peace.";
      
      finalEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        trackerAnswers,
        reflectionAnswers,
        summary,
        streakCount: newStreakData.currentStreak
      };
    } catch (error) {
      console.error("Failed to generate summary", error);
      finalEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        trackerAnswers,
        reflectionAnswers,
        summary: "Your reflections are safely saved. You've taken a beautiful step in your journey today.",
        streakCount: newStreakData.currentStreak
      };
    } finally {
      setJournalEntries(prev => {
        const updatedEntries = [finalEntry, ...prev].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        localStorage.setItem('hopeAiJournalEntries', JSON.stringify(updatedEntries));
        return updatedEntries;
      });
      
      setStreakData(newStreakData);
      localStorage.setItem('hopeAiStreakData', JSON.stringify(newStreakData));
      setIsSummarizing(false);
    }
    return finalEntry!;
  }, [streakData, user?.timezone]);

  const addDevotionalJournalEntry = useCallback(async (
    series: DevotionalSeries,
    devotional: Devotional,
    questionsAndAnswers: { question: string; answer: string }[]
  ) => {
    setIsSummarizing(true);

    const newStreakData = getNextStreakState(streakData, 'devotional', user?.timezone);
    let finalEntry: JournalEntry;

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const prompt = `Based on the user's reflection on Day ${devotional.day} of the "${series.title}" devotional ('${devotional.title}'), write a gentle, one-paragraph summary from a Christian coaching perspective. The devotional was about '${devotional.scripture.reference}'. The user answered these questions:
        ${questionsAndAnswers.map(qa => `- Q: ${qa.question}\n  A: ${qa.answer}`).join('\n')}
        Reflect on their answers and offer an encouraging thought.`;
        
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
        const summary = response.text || `You've thoughtfully engaged with Day ${devotional.day} of the "${series.title}" devotional. May the truths you've reflected on today take deep root in your heart.`;
        
        const devotionalReflection: DevotionalReflection = {
            seriesTitle: series.title,
            day: devotional.day,
            devotionalTitle: devotional.title,
            questionsAndAnswers
        };

        finalEntry = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            devotionalReflection,
            summary,
            streakCount: newStreakData.currentStreak,
        };
        
    } catch (error) {
      console.error("Failed to summarize devotional", error);
      const devotionalReflection: DevotionalReflection = {
        seriesTitle: series.title,
        day: devotional.day,
        devotionalTitle: devotional.title,
        questionsAndAnswers
      };
      finalEntry = {
          id: Date.now().toString(),
          date: new Date().toISOString(),
          devotionalReflection,
          summary: `You've thoughtfully engaged with Day ${devotional.day} of the "${series.title}" devotional. Your reflections are saved.`,
          streakCount: newStreakData.currentStreak,
      };
    } finally {
        setJournalEntries(prev => {
            const updatedEntries = [finalEntry, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            localStorage.setItem('hopeAiJournalEntries', JSON.stringify(updatedEntries));
            return updatedEntries;
        });

        // Update devotional progress
        setDevotionalProgress(prev => {
            const seriesId = series.id;
            const currentDay = devotional.day;
            const lastCompletedDay = prev[seriesId]?.lastCompletedDay || 0;
            if (currentDay > lastCompletedDay) {
                const newProgress = {
                    ...prev,
                    [seriesId]: {
                        lastCompletedDay: currentDay,
                        lastCompletedDate: new Date().toISOString().split('T')[0]
                    }
                };
                localStorage.setItem('hopeAiDevotionalProgress', JSON.stringify(newProgress));
                return newProgress;
            }
            return prev;
        });
        
        setStreakData(newStreakData);
        localStorage.setItem('hopeAiStreakData', JSON.stringify(newStreakData));

        setIsSummarizing(false);
        setActivePage('LIBRARY');
    }
  }, [streakData, user?.timezone]);

 const addPrayerJournalEntry = useCallback(async (prayerReflection: PrayerReflection) => {
    setIsSummarizing(true);
    const newStreakData = getNextStreakState(streakData, 'devotional', user?.timezone); // Count as devotional activity
    let finalEntry: JournalEntry;

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const prompt = `The user prayed about "${prayerReflection.prayerTitle}" and added this personal reflection: "${prayerReflection.userResponse}". Write a short, gentle summary acknowledging their prayer and reflection.`;
        
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
        const summary = response.text || "Thank you for bringing your heart to God in prayer. Your reflections are safely saved.";
        
        finalEntry = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            prayerReflection,
            summary,
            streakCount: newStreakData.currentStreak
        };

    } catch (error) {
        console.error("Failed to summarize prayer reflection", error);
        finalEntry = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            prayerReflection,
            summary: "Thank you for bringing your heart to God in prayer. Your reflections are safely saved.",
            streakCount: newStreakData.currentStreak
        };
    } finally {
        setJournalEntries(prev => {
            const updatedEntries = [finalEntry, ...prev].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            localStorage.setItem('hopeAiJournalEntries', JSON.stringify(updatedEntries));
            return updatedEntries;
        });
        
        setStreakData(newStreakData);
        localStorage.setItem('hopeAiStreakData', JSON.stringify(newStreakData));
        setIsSummarizing(false);
    }
  }, [streakData, user?.timezone]);

 const addChatJournalEntry = useCallback(async (transcript: TranscriptEntry[]) => {
    if (transcript.length === 0) return;

    setIsSummarizing(true);
    const newStreakData = getNextStreakState(streakData, 'chat', user?.timezone);
    let finalEntry: JournalEntry;

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const transcriptText = transcript.map(t => `${t.sender === 'user' ? 'You' : 'HopeAI'}: ${t.text}`).join('\n');
        const prompt = `Based on the following conversation with HopeAI, write a gentle, one-paragraph summary from a Christian coaching perspective. Highlight the key theme or feeling the user expressed and offer a brief, encouraging thought.
        ---
        ${transcriptText}
        ---`;
        
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
        const summary = response.text || "Your conversation has been saved. May you continue to find encouragement and peace.";
        
        finalEntry = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            chatReflection: {
                title: "Conversation with HopeAI",
                transcript,
            },
            summary,
            streakCount: newStreakData.currentStreak
        };
    } catch (error) {
        console.error("Failed to summarize chat", error);
        finalEntry = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            chatReflection: {
                title: "Conversation with HopeAI",
                transcript,
            },
            summary: "Your conversation has been saved. Your progress for today has been recorded.",
            streakCount: newStreakData.currentStreak
        };
    } finally {
        setJournalEntries(prev => {
            const updatedEntries = [finalEntry, ...prev].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            localStorage.setItem('hopeAiJournalEntries', JSON.stringify(updatedEntries));
            return updatedEntries;
        });
        
        setStreakData(newStreakData);
        localStorage.setItem('hopeAiStreakData', JSON.stringify(newStreakData));
        setIsSummarizing(false);
    }
  }, [streakData, user?.timezone]);


  const setActivePage = useCallback((newPage: string) => {
    // Basic navigation logic
    if (newPage === page) return;

    if (pageStack[pageStack.length - 1] !== newPage) {
        setPageStack([...pageStack, newPage]);
    }
    setPage(newPage);
    setSidebarOpen(false);
  }, [page, pageStack]);

  const goBack = () => {
    if (pageStack.length > 1) {
      const newStack = [...pageStack];
      newStack.pop();
      setPageStack(newStack);
      setPage(newStack[newStack.length - 1]);
    }
  };

  const getStreakColor = (streak: number): string => {
    if (streak <= 0) return 'text-gray-400';
    if (streak <= 2) return 'text-sky-500'; // Light Blue
    if (streak <= 6) return 'text-amber-500'; // Yellow/Orange
    if (streak <= 13) return 'text-red-500'; // Red
    return 'text-red-600'; // Hot Red
  };

  const Header: React.FC = () => (
    <header className="flex items-center justify-between h-16 px-4 bg-[#f4f1ed] border-b border-[#ceb792]/50 sticky top-0 z-10">
      <div className="flex items-center">
        <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-full hover:bg-black/5 text-[#202020]">
            <MenuIcon className="h-6 w-6" />
        </button>
        {pageStack.length > 1 && (
            <button onClick={goBack} className="ml-2 p-2 rounded-full hover:bg-black/5 text-[#202020]">
                <ChevronLeftIcon className="h-6 w-6" />
            </button>
        )}
      </div>
       <div className="flex items-center space-x-3">
        {headerExtras}
        <div id="header-streak" className={`flex items-center space-x-1 font-bold ${getStreakColor(streakData.currentStreak)}`}>
            <FlameIcon className="h-6 w-6" />
            <span>{streakData.currentStreak}</span>
        </div>
        <button id="header-profile" onClick={() => setActivePage('SETTINGS')} className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
             {user?.profilePicture ? (
                <img src={user.profilePicture} alt="Profile" className="w-full h-full object-cover" />
            ) : (
                <div className="flex items-center justify-center h-full w-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                </div>
            )}
        </button>
       </div>
    </header>
  );

  useEffect(() => {
    // Save transcripts when they change
    localStorage.setItem('hopeAiTranscripts', JSON.stringify(transcripts));
  }, [transcripts]);

  if (!user) {
    if (showPrivacyDuringOrientation) {
        return (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 antialiased">
                <div className="bg-[#f4f1ed] rounded-2xl shadow-xl w-full max-w-3xl h-[90vh] flex flex-col">
                    <div className="p-4 border-b border-[#ceb792]/50 flex-shrink-0 flex justify-between items-center">
                        <h2 className="text-xl text-[#202020]">Privacy Policy</h2>
                        <button onClick={() => setShowPrivacyDuringOrientation(false)} className="p-2 rounded-full hover:bg-black/5">
                            <CloseIcon />
                        </button>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        <PrivacyPolicyPage />
                    </div>
                </div>
            </div>
        );
    }
    return <OrientationPage onComplete={handleNewUserSetup} onShowPrivacy={() => setShowPrivacyDuringOrientation(true)} />;
  }

  const renderPage = () => {
    const props = { setHeaderExtras, setActivePage };
    switch (page) {
      case 'HOME':
        return <HomePage {...props} devotionalProgress={devotionalProgress} startDevotional={(series, day) => {
            setActiveDevotional({ series, devotional: series.devotionals[day - 1] });
            setActivePage('DEVOTIONAL_PLAYER');
        }} />;
      case 'CHAT_MENU':
        return <ChatMenuPage {...props} 
            hasExistingChat={transcripts.length > 0}
            continueChat={() => setActivePage('CHAT')}
            startNewChat={(prompt) => {
                setTranscripts([]);
                chatRef.current = null;
                setInitialChatPrompt(prompt);
                setActivePage('CHAT');
            }}
        />;
      case 'CHAT':
        return <ChatPage 
            setHeaderExtras={setHeaderExtras}
            transcripts={transcripts}
            setTranscripts={setTranscripts}
            chatRef={chatRef}
            initialChatPrompt={initialChatPrompt}
            clearInitialChatPrompt={() => setInitialChatPrompt(null)}
            addChatJournalEntry={addChatJournalEntry}
            user={user}
        />;
      case 'MY_JOURNEY':
        return <CalendarPage 
            journalEntries={journalEntries}
            viewActivityDetail={(entry) => {
                setActiveActivityDetail(entry);
                setActivePage('ACTIVITY_DETAIL');
            }}
            setHeaderExtras={setHeaderExtras}
            user={user}
        />;
      case 'JOURNAL':
        return <JournalPage {...props} journalEntries={journalEntries} addJournalEntry={addJournalEntry} isSummarizing={isSummarizing} user={user} />;
      case 'PAST_ENTRIES':
        return <PastEntriesPage {...props} journalEntries={journalEntries} />;
      case 'LIBRARY':
        return <LibraryPage {...props} 
            startDevotional={(series, day) => {
                setActiveDevotional({ series, devotional: series.devotionals[day - 1] });
                setActivePage('DEVOTIONAL_PLAYER');
            }}
            devotionalProgress={devotionalProgress}
            addPrayerJournalEntry={addPrayerJournalEntry}
            isSummarizing={isSummarizing}
        />;
      case 'DEVOTIONAL_PLAYER':
        if(activeDevotional) {
            return <DevotionalPlayerPage {...props} 
                series={activeDevotional.series} 
                devotional={activeDevotional.devotional}
                onComplete={(qas) => addDevotionalJournalEntry(activeDevotional.series, activeDevotional.devotional, qas)}
                isSummarizing={isSummarizing}
            />;
        }
        return null; // or a fallback UI
      case 'ACTIVITY_DETAIL':
        if(activeActivityDetail) {
            return <ActivityDetailPage activity={activeActivityDetail} setHeaderExtras={setHeaderExtras} />;
        }
        return null;
      case 'SETTINGS':
        return <SettingsPage 
            user={user} 
            onUpdateUser={saveUser} 
            setActivePage={setActivePage} 
        />;
      case 'DISCLAIMER':
        return <DisclaimerPage />;
       case 'PRIVACY_POLICY':
        return <PrivacyPolicyPage />;
       case 'TERMS_OF_SERVICE':
        return <TermsOfServicePage />;
      default:
        return <HomePage {...props} devotionalProgress={devotionalProgress} startDevotional={() => {}} />;
    }
  };

  return (
    <div className="h-screen w-screen flex antialiased text-[#202020] bg-white">
      {/* Sidebar for larger screens */}
      <div className="hidden md:block w-72 flex-shrink-0">
        <Sidebar activePage={page} setActivePage={setActivePage} />
      </div>

      {/* Mobile Sidebar (off-canvas) */}
      <div
        className={`fixed inset-0 z-30 transition-opacity duration-300 md:hidden ${
          isSidebarOpen ? 'bg-black/50' : 'bg-transparent pointer-events-none'
        }`}
        onClick={() => setSidebarOpen(false)}
      >
        <div
          className={`fixed inset-y-0 left-0 w-72 bg-white transform transition-transform duration-300 ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <Sidebar activePage={page} setActivePage={setActivePage} />
           <button onClick={() => setSidebarOpen(false)} className="absolute top-4 right-4 text-[#202020] p-2">
            <CloseIcon />
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 overflow-y-auto bg-[#f4f1ed]">
          {renderPage()}
        </main>
        {/* Footer for smaller screens */}
        <div className="md:hidden">
          <Footer activePage={page} setActivePage={setActivePage} />
        </div>
      </div>
      
      {isOnboarding && (
          <OnboardingGuide onComplete={() => {
              setIsOnboarding(false);
              localStorage.setItem('hopeAiOnboardingComplete', 'true');
          }} />
      )}
    </div>
  );
};

export default App;