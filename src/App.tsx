import React, { useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { 
  $activeStoryId, 
  $userProfile, 
  $isJournalOpen,
  $isProfileOpen,
  $isCertificateOpen
} from './stores/storyStore';
import { STORIES } from './data/stories';
import { Navbar } from './components/Navbar';
import { StorySelector } from './components/StorySelector';
import { StoryReader } from './components/StoryReader';
import { TadabburJournalModal } from './components/TadabburJournalModal';
import { ProfileModal } from './components/ProfileModal';
import { CertificateModal } from './components/CertificateModal';
import { Sparkles, Heart, ShieldCheck, BookOpen, Star } from 'lucide-react';

export default function App() {
  const activeStoryId = useStore($activeStoryId);
  const profile = useStore($userProfile);

  const activeStory = STORIES.find(s => s.id === activeStoryId);

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800 flex flex-col font-sans selection:bg-amber-200 selection:text-indigo-950">
      {/* Top Navbar with Reader Controls & Stats */}
      <Navbar />

      {/* Main Content View */}
      <main className="flex-1">
        {activeStory ? (
          <StoryReader story={activeStory} />
        ) : (
          <StorySelector />
        )}
      </main>

      {/* Modals managed by Nanostores */}
      <TadabburJournalModal />
      <ProfileModal />
      <CertificateModal />

      {/* Footer */}
      <footer className="mt-16 bg-white border-t-4 border-sky-100 py-8 text-center text-xs text-slate-500 space-y-2">
        <div className="flex items-center justify-center gap-2 text-indigo-900 font-extrabold text-sm">
          <span className="w-6 h-6 rounded-full bg-amber-400 text-white flex items-center justify-center text-xs font-bold shadow-xs">
            📖
          </span>
          <span>StoryTadabbur — Media Pembelajaran Akhlak & Kisah Islami Bergizi</span>
        </div>
        <p className="max-w-md mx-auto text-slate-400 text-xs">
          Didukung oleh Gemini AI dengan guardrails edukasi akhlak karimah, bahasa santun, dan pembatasan penggambaran visual fisik Nabi/Sahabat.
        </p>
        <p className="text-[11px] text-sky-600 font-bold uppercase tracking-wider">
          State tersimpan aman di peramban menggunakan Nanostores 🌟
        </p>
      </footer>
    </div>
  );
}
