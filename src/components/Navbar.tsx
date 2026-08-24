import React from 'react';
import { useStore } from '@nanostores/react';
import { 
  $userProfile, 
  $isJournalOpen, 
  $isProfileOpen, 
  $tadabburJournal,
  $activeStoryId,
  setActiveStory,
  setFontSize
} from '../stores/storyStore';
import { 
  BookOpen, 
  Sparkles, 
  Star, 
  Flame, 
  BookMarked, 
  User, 
  Volume2, 
  VolumeX,
  Type,
  Award
} from 'lucide-react';
import { FontSizeOption } from '../types';

export const Navbar: React.FC = () => {
  const profile = useStore($userProfile);
  const journal = useStore($tadabburJournal);
  const activeStoryId = useStore($activeStoryId);

  const fontOptions: { id: FontSizeOption; label: string }[] = [
    { id: 'normal', label: 'A' },
    { id: 'large', label: 'A+' },
    { id: 'extra-large', label: 'A++' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b-4 border-sky-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand / Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none group" 
            onClick={() => setActiveStory(null)}
          >
            <div className="w-11 h-11 bg-amber-400 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-sm group-hover:rotate-6 transition-transform">
              📖
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black text-indigo-900 tracking-tight">
                  StoryTadabbur
                </span>
                <span className="bg-sky-100 text-sky-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-sky-200 uppercase tracking-wider">
                  Anak SD
                </span>
              </div>
              <p className="text-xs text-sky-600 font-bold hidden sm:block">
                Baca Cerita, Petik Hikmah & Tanya Ustadz AI
              </p>
            </div>
          </div>

          {/* Center Navigation / Story Switch */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setActiveStory(null)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeStoryId === null
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                  : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-2 border-indigo-100'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Daftar Cerita
            </button>

            {/* Font Size Selector for Kid Readers */}
            <div className="flex items-center bg-sky-50 rounded-xl p-1 border-2 border-sky-100">
              <span className="px-2 text-xs text-sky-700 font-bold flex items-center gap-1">
                <Type className="w-3.5 h-3.5" />
                Huruf:
              </span>
              {fontOptions.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setFontSize(opt.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all ${
                    profile.fontSize === opt.id
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stats & Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Stars Count Pill */}
            <div 
              className="flex items-center gap-1.5 bg-amber-50 border-2 border-amber-200 px-3 py-1.5 rounded-full text-amber-900 font-black text-sm shadow-xs cursor-pointer hover:bg-amber-100 transition-all active:scale-95"
              title="Bintang Kebaikan & Membaca"
              onClick={() => $isProfileOpen.set(true)}
            >
              <Star className="w-4 h-4 text-amber-500 fill-amber-400 animate-bounce" />
              <span>{profile.stars}</span>
              <span className="hidden sm:inline text-xs font-bold text-amber-700">Bintang</span>
            </div>

            {/* Reading Streak Pill */}
            <div 
              className="hidden sm:flex items-center gap-1 bg-orange-50 border-2 border-orange-200 px-2.5 py-1.5 rounded-full text-orange-700 font-black text-xs shadow-xs"
              title="Hari Berturut-turut Belajar"
            >
              <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-400" />
              <span>{profile.readingStreak} Hari</span>
            </div>

            {/* Journal Modal Button */}
            <button
              onClick={() => $isJournalOpen.set(true)}
              className="relative p-2 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-all border-2 border-indigo-100 cursor-pointer"
              title="Jurnal Tadabbur & Misi Kebaikan"
            >
              <BookMarked className="w-5 h-5" />
              {journal.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                  {journal.length}
                </span>
              )}
            </button>

            {/* User Profile / Avatar Button */}
            <button
              onClick={() => $isProfileOpen.set(true)}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 rounded-xl border-2 border-indigo-200 transition-all cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-white border border-indigo-200 flex items-center justify-center text-lg leading-none shadow-xs">
                {profile.avatar || '🌟'}
              </div>
              <div className="text-left hidden lg:block">
                <p className="text-xs font-black text-indigo-950 leading-tight truncate max-w-[100px]">
                  {profile.name}
                </p>
                <p className="text-[10px] text-sky-600 font-bold leading-none">
                  {profile.grade}
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
