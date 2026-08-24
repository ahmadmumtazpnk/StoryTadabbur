import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { 
  $userProfile, 
  $activeChapterIndex, 
  setActiveChapterIndex, 
  setActiveStory, 
  markChapterCompleted,
  addStars,
  $isCertificateOpen
} from '../stores/storyStore';
import { Story, Chapter } from '../types';
import { TextToSpeechHelper } from '../utils/speech';
import { TanyaUstadzSection } from './TanyaUstadzSection';
import confetti from 'canvas-confetti';
import { 
  ArrowLeft, 
  ArrowRight, 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  HelpCircle, 
  Lightbulb, 
  Award, 
  Star,
  Heart,
  ChevronRight,
  SmilePlus
} from 'lucide-react';

interface Props {
  story: Story;
}

export const StoryReader: React.FC<Props> = ({ story }) => {
  const profile = useStore($userProfile);
  const activeChapterIndex = useStore($activeChapterIndex);

  const chapter: Chapter = story.chapters[activeChapterIndex] || story.chapters[0];

  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [isQuizSubmitted, setIsQuizSubmitted] = useState<boolean>(false);
  const [isNarrating, setIsNarrating] = useState<boolean>(false);
  const [currentNarratedIndex, setCurrentNarratedIndex] = useState<number>(-1);

  // Font size styling mapping for child readability
  const fontClasses = {
    'normal': 'text-base sm:text-lg leading-relaxed sm:leading-loose',
    'large': 'text-lg sm:text-xl leading-loose',
    'extra-large': 'text-xl sm:text-2xl leading-loose sm:leading-[2.2]',
  }[profile.fontSize || 'normal'];

  // Reset quiz and narration when chapter changes
  useEffect(() => {
    setSelectedQuizOption(null);
    setIsQuizSubmitted(false);
    TextToSpeechHelper.stop();
    setIsNarrating(false);
    setCurrentNarratedIndex(-1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeChapterIndex, story.id]);

  const handleNarrationToggle = () => {
    if (isNarrating) {
      TextToSpeechHelper.stop();
      setIsNarrating(false);
      setCurrentNarratedIndex(-1);
      return;
    }

    const fullText = `${chapter.title}. ${chapter.paragraphs.join(' ')}`;
    setIsNarrating(true);

    TextToSpeechHelper.speak(fullText, () => {
      setIsNarrating(false);
      setCurrentNarratedIndex(-1);
    });
  };

  const handleQuizAnswer = (optionIdx: number) => {
    if (isQuizSubmitted) return;
    setSelectedQuizOption(optionIdx);
    setIsQuizSubmitted(true);

    const isCorrect = chapter.quiz.options[optionIdx].isCorrect;
    if (isCorrect) {
      addStars(2);
      markChapterCompleted(story.id, chapter.id);

      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#f59e0b', '#3b82f6', '#ec4899'],
      });
    }
  };

  const handleNextChapter = () => {
    markChapterCompleted(story.id, chapter.id);
    if (activeChapterIndex < story.chapters.length - 1) {
      setActiveChapterIndex(activeChapterIndex + 1);
    } else {
      // Finished all chapters!
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.5 },
      });
      $isCertificateOpen.set(true);
    }
  };

  const isCurrentChapterDone = profile.completedChapters.includes(`${story.id}:${chapter.id}`);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={() => setActiveStory(null)}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border-2 border-indigo-100 px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Pilihan Cerita</span>
        </button>

        <div className="flex items-center gap-3">
          {/* Read Aloud Audio Toggle */}
          <button
            onClick={handleNarrationToggle}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              isNarrating
                ? 'bg-rose-500 text-white animate-pulse shadow-rose-200 ring-2 ring-rose-200'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-100 ring-2 ring-indigo-200'
            }`}
          >
            {isNarrating ? (
              <>
                <VolumeX className="w-4 h-4" />
                <span>Hentikan Suara</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" />
                <span>Dengarkan Cerita 🎧</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Story Container with Vibrant Palette Card Look */}
      <div className="bg-white rounded-3xl border-b-8 border-r-8 border-indigo-100 shadow-xl overflow-hidden flex flex-col">
        {/* Colorful Chapter Banner with Decorative Curve */}
        <div className="h-48 sm:h-60 bg-amber-100 relative overflow-hidden flex flex-col items-center justify-center p-6 sm:p-8 text-center border-b border-amber-200">
          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 C 20 0 50 0 100 100 Z" fill="#fbbf24"></path>
            </svg>
          </div>

          <div className="relative z-10 space-y-2 max-w-xl">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="bg-amber-400 text-indigo-950 px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-xs">
                Bab {chapter.chapterNumber}: {chapter.title}
              </span>
              <span className="bg-white/80 text-indigo-900 px-3 py-1 rounded-full text-xs font-bold border border-amber-200">
                {story.title}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-indigo-950 tracking-tight leading-tight pt-1">
              {chapter.title}
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 font-bold max-w-md mx-auto">
              {story.subtitle}
            </p>
          </div>
        </div>

        {/* Inner Padding & Stepper */}
        <div className="p-6 sm:p-10 space-y-8">
          {/* Chapter Stepper Buttons */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-black text-sky-500 tracking-widest">
                Pilih Bab Cerita:
              </span>
              <span className="text-xs font-bold text-slate-500">
                Bab {activeChapterIndex + 1} dari {story.chapters.length}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {story.chapters.map((ch, idx) => {
                const isDone = profile.completedChapters.includes(`${story.id}:${ch.id}`);
                const isActive = idx === activeChapterIndex;

                return (
                  <button
                    key={ch.id}
                    onClick={() => setActiveChapterIndex(idx)}
                    className={`p-3.5 rounded-2xl text-left border-2 transition-all relative overflow-hidden cursor-pointer ${
                      isActive
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200 scale-102'
                        : isDone
                        ? 'bg-sky-50 text-indigo-950 border-sky-200 hover:bg-sky-100'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-black">
                      <span>Bab {ch.chapterNumber}</span>
                      {isDone && (
                        <CheckCircle2 className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-emerald-500'}`} />
                      )}
                    </div>
                    <p className={`text-[11px] font-bold truncate mt-0.5 ${isActive ? 'text-sky-100' : 'text-slate-500'}`}>
                      {ch.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Narration notification if playing */}
          {isNarrating && (
            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 text-xs font-bold text-amber-950 flex items-center gap-2 animate-pulse shadow-xs">
              <Sparkles className="w-5 h-5 text-amber-600 shrink-0" />
              <span>
                Sedang membacakan cerita dengan suara narator... Dengarkan dengan seksama ya!
              </span>
            </div>
          )}

          {/* Reading Paragraphs */}
          <div className={`space-y-6 text-slate-700 ${fontClasses}`}>
            {chapter.paragraphs.map((p, pIdx) => (
              <p 
                key={pIdx}
                className="leading-relaxed bg-slate-50/70 hover:bg-sky-50/50 p-5 rounded-2xl border border-slate-100 hover:border-sky-200 transition-colors"
              >
                {p}
              </p>
            ))}
          </div>

          {/* Tadabbur Reflection & Moral Highlight Box */}
          <div className="rounded-3xl bg-amber-50/70 p-6 sm:p-8 border-2 border-amber-200/80 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-indigo-950 font-black text-sm uppercase tracking-wide">
              <div className="w-8 h-8 rounded-xl bg-amber-400 text-white flex items-center justify-center font-bold text-base shadow-xs">
                💡
              </div>
              <span>Tadabbur & Renungan Hikmah Bab {chapter.chapterNumber}</span>
            </div>

            <div className="space-y-3">
              <h4 className="font-black text-lg sm:text-xl text-indigo-950">
                {chapter.moralTakeaway}
              </h4>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic border-l-8 border-emerald-400 pl-6 bg-emerald-50/80 py-4 rounded-r-2xl border-y border-r border-emerald-100">
                "{chapter.tadabburReflection}"
              </p>
            </div>

            {/* Daily Kindness Mission Pill */}
            <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t-2 border-amber-200/60">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🌟</span>
                <div>
                  <p className="text-[10px] font-black text-amber-800 uppercase tracking-wider">Tantangan Kebaikan Hari Ini:</p>
                  <p className="text-xs sm:text-sm font-bold text-indigo-950">{chapter.kindnessMission}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Checkpoint: Quiz Hikmah Anak Sholeh */}
          <div className="rounded-3xl bg-slate-50 p-6 sm:p-8 border-2 border-slate-200 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-400 text-white flex items-center justify-center font-black text-lg shadow-sm">
                  ?
                </div>
                <div>
                  <h4 className="font-black text-base sm:text-lg text-indigo-950">
                    Kuis Hikmah & Akhlak
                  </h4>
                  <p className="text-xs text-slate-500 font-bold">
                    Uji pemahamanmu dan raih +2 Bintang Kebaikan ⭐
                  </p>
                </div>
              </div>

              {isQuizSubmitted && chapter.quiz.options[selectedQuizOption!].isCorrect && (
                <span className="bg-emerald-400 text-white text-xs font-black px-3.5 py-1.5 rounded-full shadow-md shadow-emerald-200 animate-bounce">
                  +2 Bintang Diraih! 🎉
                </span>
              )}
            </div>

            <p className="text-sm sm:text-base font-bold text-slate-800">
              {chapter.quiz.question}
            </p>

            {/* Quiz Options */}
            <div className="space-y-3">
              {chapter.quiz.options.map((opt, oIdx) => {
                const isSelected = selectedQuizOption === oIdx;
                let btnStyle = 'bg-white border-2 border-slate-200 text-slate-800 hover:border-indigo-300 hover:bg-sky-50';

                if (isQuizSubmitted) {
                  if (opt.isCorrect) {
                    btnStyle = 'bg-emerald-50 border-2 border-emerald-500 text-emerald-950 font-black';
                  } else if (isSelected && !opt.isCorrect) {
                    btnStyle = 'bg-rose-50 border-2 border-rose-400 text-rose-900 font-bold';
                  } else {
                    btnStyle = 'bg-white border-slate-200 text-slate-400 opacity-60';
                  }
                }

                return (
                  <button
                    key={oIdx}
                    disabled={isQuizSubmitted}
                    onClick={() => handleQuizAnswer(oIdx)}
                    className={`w-full p-4 rounded-2xl text-left text-xs sm:text-sm transition-all flex items-center justify-between gap-3 cursor-pointer ${btnStyle}`}
                  >
                    <span>{opt.text}</span>
                    {isQuizSubmitted && opt.isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Quiz Explanation */}
            {isQuizSubmitted && selectedQuizOption !== null && (
              <div className={`p-4 rounded-2xl text-xs sm:text-sm border-2 animate-in fade-in duration-200 ${
                chapter.quiz.options[selectedQuizOption].isCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-medium'
                  : 'bg-amber-50 border-amber-300 text-amber-950 font-medium'
              }`}>
                <p className="font-black mb-1">
                  {chapter.quiz.options[selectedQuizOption].isCorrect ? '✨ Masya Allah, Jawabanmu Tepat!' : '💡 Penjelasan Hikmah:'}
                </p>
                <p>{chapter.quiz.options[selectedQuizOption].explanation}</p>
              </div>
            )}
          </div>

          {/* Interactive Tanya Ustadz AI Section */}
          <TanyaUstadzSection story={story} chapter={chapter} />
        </div>

        {/* Bottom Navigation Controls */}
        <div className="h-22 bg-slate-50 border-t-2 border-slate-100 px-6 sm:px-10 flex items-center justify-between">
          <button
            disabled={activeChapterIndex === 0}
            onClick={() => setActiveChapterIndex(activeChapterIndex - 1)}
            className="px-5 py-2.5 bg-indigo-50 text-indigo-700 rounded-xl font-bold border-2 border-indigo-100 hover:bg-indigo-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all inline-flex items-center gap-2 text-xs sm:text-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali</span>
          </button>

          {/* Stepper Dots */}
          <div className="hidden sm:flex items-center gap-2">
            {story.chapters.map((_, i) => (
              <span
                key={i}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === activeChapterIndex
                    ? 'w-6 bg-indigo-600'
                    : i < activeChapterIndex
                    ? 'bg-emerald-400'
                    : 'bg-slate-300'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNextChapter}
            className="px-6 sm:px-8 py-3 bg-orange-400 hover:bg-orange-500 text-white rounded-xl font-black text-xs sm:text-sm shadow-lg shadow-orange-100 ring-2 ring-orange-200 transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            {activeChapterIndex < story.chapters.length - 1 ? (
              <>
                <span>Lanjut Membaca</span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>Selesaikan & Ambil Hadiah!</span>
                <Award className="w-4 h-4 text-amber-200" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
