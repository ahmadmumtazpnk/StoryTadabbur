import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import { STORIES } from '../data/stories';
import { $userProfile, setActiveStory } from '../stores/storyStore';
import { MoralCategory } from '../types';
import { 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Heart, 
  ShieldCheck, 
  Coins, 
  Award,
  BookMarked,
  Layers
} from 'lucide-react';

export const StorySelector: React.FC = () => {
  const profile = useStore($userProfile);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories: { id: string; label: string; icon: string }[] = [
    { id: 'all', label: 'Semua Cerita', icon: '✨' },
    { id: 'kejujuran', label: 'Kejujuran', icon: '🍯' },
    { id: 'kasih-sayang', label: 'Kasih Sayang', icon: '🕊️' },
    { id: 'sedekah', label: 'Sedekah & Syukur', icon: '🌴' },
    { id: 'amanah', label: 'Amanah & Tanggung Jawab', icon: '🏮' },
  ];

  const filteredStories = selectedCategory === 'all'
    ? STORIES
    : STORIES.filter(s => s.category === selectedCategory);

  const getStoryProgress = (storyId: string, totalChapters: number) => {
    const completedCount = profile.completedChapters.filter(key => key.startsWith(`${storyId}:`)).length;
    return {
      completedCount,
      percentage: Math.round((completedCount / totalChapters) * 100),
      isFullyCompleted: profile.completedStories.includes(storyId) || completedCount >= totalChapters
    };
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-800 to-indigo-950 text-white p-6 sm:p-10 shadow-xl border-b-8 border-r-8 border-indigo-200/30">
        {/* Background Decorative Accents */}
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden md:block opacity-20 pointer-events-none text-8xl">
          🕌
        </div>

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400 text-indigo-950 text-xs font-black uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-indigo-950" />
            Tadabbur Kisah Islami Bergizi
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
            Assalamu'alaikum, <span className="text-amber-300 underline decoration-amber-400 decoration-wavy underline-offset-4">{profile.name}</span>! 👋
          </h1>

          <p className="text-sky-100 text-sm sm:text-base leading-relaxed font-medium">
            Yuk pilih kisah penuh hikmah hari ini. Baca ceritanya, jawab kuis akhlak serunya, dan tanyakan nasihat kebaikan langsung kepada <strong>Ustadz Salman AI</strong> di akhir setiap bab!
          </p>

          {/* Quick Stats Grid */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/20 flex items-center gap-2 shadow-xs">
              <span className="text-xl">⭐</span>
              <div>
                <p className="text-[10px] text-sky-200 uppercase font-black tracking-wider">Total Bintang</p>
                <p className="text-base font-black text-amber-300 leading-none">{profile.stars}</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/20 flex items-center gap-2 shadow-xs">
              <span className="text-xl">📖</span>
              <div>
                <p className="text-[10px] text-sky-200 uppercase font-black tracking-wider">Cerita Selesai</p>
                <p className="text-base font-black text-white leading-none">
                  {profile.completedStories.length} / {STORIES.length}
                </p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/20 flex items-center gap-2 shadow-xs">
              <span className="text-xl">🔥</span>
              <div>
                <p className="text-[10px] text-sky-200 uppercase font-black tracking-wider">Streak Belajar</p>
                <p className="text-base font-black text-orange-300 leading-none">{profile.readingStreak} Hari</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-700" />
            <h2 className="text-xl font-black text-indigo-950">Pilihan Tema Akhlak</h2>
          </div>
          <span className="text-xs text-sky-600 font-bold uppercase tracking-wider">
            {filteredStories.length} Cerita Tersedia
          </span>
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-sm whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-102'
                  : 'bg-white text-slate-700 hover:bg-sky-50 border-2 border-sky-100'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {filteredStories.map((story) => {
          const progress = getStoryProgress(story.id, story.chapters.length);

          return (
            <div
              key={story.id}
              className="group bg-white rounded-3xl p-6 border-b-8 border-r-8 border-indigo-100 shadow-xl hover:border-indigo-200 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                    {story.coverBadge}
                  </span>
                  
                  <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-sky-500" />
                      {story.estimatedMinutes} menit
                    </span>
                    <span className="bg-sky-100 text-indigo-800 px-2.5 py-0.5 rounded-md font-extrabold text-[11px]">
                      {story.targetAge}
                    </span>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-xl font-black text-indigo-950 group-hover:text-indigo-600 transition-colors leading-snug">
                    {story.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-bold mt-1">
                    {story.subtitle}
                  </p>
                </div>

                <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed font-normal">
                  {story.summary}
                </p>

                {/* Progress Bar in Vibrant Palette style */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[10px] uppercase text-sky-500 tracking-widest font-black">Progress Cerita:</span>
                    <span className={progress.isFullyCompleted ? 'text-emerald-600 font-black' : 'text-indigo-950 font-bold'}>
                      {progress.completedCount} / {story.chapters.length} Bab Selesai
                    </span>
                  </div>
                  <div className="w-full h-3 bg-sky-100 rounded-full overflow-hidden border border-sky-200">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        progress.isFullyCompleted
                          ? 'bg-emerald-400'
                          : 'bg-emerald-400'
                      }`}
                      style={{ width: `${progress.percentage}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-black text-amber-700">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>+ {story.chapters.length * 5} Bintang Hikmah</span>
                </div>

                <button
                  onClick={() => setActiveStory(story.id, 0)}
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-black text-sm transition-all cursor-pointer ${
                    progress.isFullyCompleted
                      ? 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-2 border-indigo-100'
                      : progress.completedCount > 0
                      ? 'bg-orange-400 hover:bg-orange-500 text-white shadow-lg shadow-orange-100 ring-2 ring-orange-200'
                      : 'bg-orange-400 hover:bg-orange-500 text-white shadow-lg shadow-orange-100 ring-2 ring-orange-200'
                  }`}
                >
                  {progress.isFullyCompleted ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Baca Ulang
                    </>
                  ) : progress.completedCount > 0 ? (
                    <>
                      Lanjut Membaca
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Mulai Membaca
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
