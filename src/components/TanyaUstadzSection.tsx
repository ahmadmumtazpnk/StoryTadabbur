import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { Chapter, Story } from '../types';
import { 
  $userProfile, 
  saveJournalEntry, 
  $tadabburJournal,
  addStars
} from '../stores/storyStore';
import { TextToSpeechHelper } from '../utils/speech';
import confetti from 'canvas-confetti';
import { 
  Sparkles, 
  Send, 
  Volume2, 
  VolumeX, 
  BookmarkCheck, 
  CheckCircle2, 
  HelpCircle, 
  MessageSquare, 
  Mic, 
  MicOff, 
  RotateCcw, 
  Lightbulb,
  HeartHandshake,
  ShieldAlert,
  Bot,
  Star
} from 'lucide-react';

interface Props {
  story: Story;
  chapter: Chapter;
}

export const TanyaUstadzSection: React.FC<Props> = ({ story, chapter }) => {
  const profile = useStore($userProfile);
  const journal = useStore($tadabburJournal);

  const [questionInput, setQuestionInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>(chapter.quickQuestions || []);
  const [isSavedToJournal, setIsSavedToJournal] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Reset answer when chapter changes
  useEffect(() => {
    setQuestionInput('');
    setAnswer(null);
    setSuggestedQuestions(chapter.quickQuestions || []);
    setIsSavedToJournal(false);
    setErrorMessage(null);
    TextToSpeechHelper.stop();
    setIsSpeaking(false);
  }, [chapter.id, story.id]);

  const handleAskUstadz = async (customPrompt?: string) => {
    const q = (customPrompt || questionInput).trim();
    if (!q) return;

    setIsLoading(true);
    setErrorMessage(null);
    setAnswer(null);
    setIsSavedToJournal(false);
    TextToSpeechHelper.stop();
    setIsSpeaking(false);

    try {
      const response = await fetch('/api/tanya-ustadz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          storyTitle: story.title,
          chapterTitle: chapter.title,
          chapterSummary: chapter.moralTakeaway,
          childName: profile.name,
          childGrade: profile.grade,
        }),
      });

      if (!response.ok) {
        throw new Error('Gagal menghubungi Ustadz AI');
      }

      const data = await response.json();
      setAnswer(data.answer);
      if (data.suggestedNextQuestions && data.suggestedNextQuestions.length > 0) {
        setSuggestedQuestions(data.suggestedNextQuestions);
      }

      // Automatically speak answer if user enabled auto speech
      if (profile.autoSpeechNarration) {
        speakUstadzAnswer(data.answer);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(
        'Assalamu\'alaikum! Jaringan sedang sedikit lambat. Coba tekan tombol Tanya lagi ya adik sholeh/sholehah!'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveToJournal = () => {
    if (!answer) return;

    const q = questionInput || chapter.quickQuestions[0] || 'Pertanyaan Hikmah';
    saveJournalEntry({
      storyId: story.id,
      storyTitle: story.title,
      chapterTitle: chapter.title,
      question: q,
      ustadzAnswer: answer,
      kindnessMission: chapter.kindnessMission,
      isMissionCompleted: false,
    });

    setIsSavedToJournal(true);

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#10b981', '#f59e0b', '#06b6d4'],
    });
  };

  const speakUstadzAnswer = (textToSpeak: string) => {
    if (isSpeaking) {
      TextToSpeechHelper.stop();
      setIsSpeaking(false);
      return;
    }

    // Clean markdown asterisks for smoother TTS
    const cleanText = textToSpeak.replace(/[*_#`]/g, '');
    const ok = TextToSpeechHelper.speak(cleanText, () => {
      setIsSpeaking(false);
    });

    if (ok) {
      setIsSpeaking(true);
    }
  };

  // Voice Speech Recognition (Web Speech API)
  const handleVoiceInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Fitur suara tidak didukung di browser ini. Kamu bisa langsung mengetik ya!');
      return;
    }

    if (isRecordingVoice) {
      setIsRecordingVoice(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'id-ID';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsRecordingVoice(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQuestionInput(transcript);
        setIsRecordingVoice(false);
      };

      recognition.onerror = () => {
        setIsRecordingVoice(false);
      };

      recognition.onend = () => {
        setIsRecordingVoice(false);
      };

      recognition.start();
    } catch (e) {
      console.warn(e);
      setIsRecordingVoice(false);
    }
  };

  return (
    <section className="bg-white rounded-3xl border-b-8 border-r-8 border-sky-100 shadow-xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
      {/* Decorative ambient subtle circle */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-sky-100/50 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-2xl shadow-inner text-white">
            👳
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-indigo-900 text-xl leading-none">
                Tanya Ustadz AI
              </h3>
              <span className="text-[10px] text-emerald-600 font-black uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Aktif & Siap Menjawab
              </span>
            </div>
            <p className="text-xs text-slate-500 font-bold mt-1">
              Tanyakan hikmah akhlak atau kebaikan dari bab ini kepada Ustadz Salman
            </p>
          </div>
        </div>

        {/* Guardrail Policy Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-600 text-xs font-bold self-start sm:self-center">
          <ShieldAlert className="w-4 h-4 text-amber-500" />
          <span>Fokus Akhlak & Tanpa Visual Fisik Nabi</span>
        </div>
      </div>

      {/* Suggested Quick Questions */}
      <div className="space-y-2.5 relative z-10">
        <p className="text-xs font-black text-indigo-900 uppercase tracking-wider flex items-center gap-1.5">
          <Lightbulb className="w-4 h-4 text-amber-500" />
          Ide Pertanyaan Seru untuk Ditanyakan:
        </p>
        <div className="flex flex-wrap gap-2">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              disabled={isLoading}
              onClick={() => {
                setQuestionInput(q);
                handleAskUstadz(q);
              }}
              className="text-left text-xs font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-800 px-3.5 py-2 rounded-xl border-2 border-indigo-100 transition-all cursor-pointer disabled:opacity-50 active:scale-95"
            >
              💬 {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input Box in Vibrant Palette Style */}
      <div className="relative z-10 space-y-3">
        <div className="relative">
          <textarea
            value={questionInput}
            onChange={(e) => setQuestionInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleAskUstadz();
              }
            }}
            placeholder={`Tulis pertanyaanmu di sini... (Contoh: "Ustadz, kenapa kita harus selalu jujur walau sulit?")`}
            rows={2}
            className="w-full bg-slate-50 border-2 border-indigo-100 focus:border-indigo-400 rounded-2xl p-4 pr-28 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-200 transition-all resize-none leading-relaxed"
          />

          <div className="absolute right-3 bottom-3 flex items-center gap-1.5">
            {/* Voice Input Button */}
            <button
              type="button"
              onClick={handleVoiceInput}
              title={isRecordingVoice ? 'Sedang mendengarkan suaramu...' : 'Tanya pakai suara'}
              className={`p-2 rounded-xl border-2 transition-all cursor-pointer ${
                isRecordingVoice
                  ? 'bg-rose-500 border-rose-400 text-white animate-pulse'
                  : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200'
              }`}
            >
              {isRecordingVoice ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Send Button */}
            <button
              type="button"
              disabled={isLoading || !questionInput.trim()}
              onClick={() => handleAskUstadz()}
              className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isLoading ? (
                <Sparkles className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Tanya</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

        {isRecordingVoice && (
          <p className="text-xs text-indigo-700 font-bold flex items-center gap-1.5 animate-pulse">
            <span>🎙️</span>
            Ustadz sedang mendengarkan suaramu... silakan bicara dengan jelas ya!
          </p>
        )}
      </div>

      {/* Loading Indicator */}
      {isLoading && (
        <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-6 text-center space-y-3 animate-pulse">
          <div className="w-12 h-12 rounded-full bg-amber-400 text-white flex items-center justify-center mx-auto text-xl shadow-xs">
            ✨
          </div>
          <p className="text-sm font-black text-indigo-950">
            Ustadz Salman sedang merangkai nasihat penuh hikmah untukmu...
          </p>
          <p className="text-xs text-sky-700 font-medium">
            "Menuntut ilmu dan bertanya tentang kebaikan adalah amalan yang sangat mulia."
          </p>
        </div>
      )}

      {/* Error State */}
      {errorMessage && (
        <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 text-xs text-rose-800 font-bold flex items-center justify-between gap-3">
          <span>{errorMessage}</span>
          <button
            onClick={() => handleAskUstadz()}
            className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Coba Lagi
          </button>
        </div>
      )}

      {/* Answer Presentation Card in Chat Bubble Style */}
      {answer && (
        <div className="space-y-4 pt-2 animate-in fade-in slide-in-from-bottom-3 duration-300">
          {/* User question bubble */}
          {questionInput && (
            <div className="flex justify-end">
              <div className="bg-white border-2 border-slate-200 p-4 rounded-2xl rounded-br-none max-w-lg text-slate-800 leading-snug shadow-xs font-semibold text-xs sm:text-sm">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  Pertanyaan {profile.name}:
                </span>
                "{questionInput}"
              </div>
            </div>
          )}

          {/* Ustadz AI Answer Bubble */}
          <div className="bg-indigo-100 p-5 sm:p-6 rounded-3xl rounded-tl-none border-2 border-indigo-200 text-indigo-950 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-indigo-200/80 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-base shadow-xs">
                  👳
                </div>
                <div>
                  <h4 className="font-black text-sm text-indigo-950">
                    Nasihat Ustadz Salman AI
                  </h4>
                  <p className="text-[10px] text-sky-700 font-bold">
                    Untuk {profile.name} ({profile.grade})
                  </p>
                </div>
              </div>

              {/* Audio Read-Aloud for Ustadz Answer */}
              <button
                onClick={() => speakUstadzAnswer(answer)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSpeaking
                    ? 'bg-rose-500 text-white animate-pulse shadow-xs'
                    : 'bg-white text-indigo-700 border border-indigo-200 hover:bg-indigo-50 shadow-xs'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>Hentikan Suara</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Dengarkan Ustadz</span>
                  </>
                )}
              </button>
            </div>

            {/* Answer Text Content */}
            <div className="text-sm sm:text-base text-indigo-950 leading-relaxed font-normal whitespace-pre-line">
              {answer}
            </div>

            {/* Action Row */}
            <div className="pt-3 border-t border-indigo-200/80 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={handleSaveToJournal}
                disabled={isSavedToJournal}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all ${
                  isSavedToJournal
                    ? 'bg-emerald-600 text-white cursor-default shadow-xs'
                    : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-200 cursor-pointer'
                }`}
              >
                {isSavedToJournal ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Tersimpan di Jurnal Tadabbur (+3 ⭐)
                  </>
                ) : (
                  <>
                    <BookmarkCheck className="w-4 h-4" />
                    Simpan ke Jurnal Tadabbur
                  </>
                )}
              </button>

              <p className="text-[11px] text-indigo-700 font-bold italic">
                "Semoga Allah memberkahi langkah kebaikanmu selalu!"
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Vibrant Banner: Hikmah Hari Ini */}
      <div className="h-24 bg-indigo-600 rounded-3xl p-5 text-white flex items-center gap-4 relative overflow-hidden shadow-lg">
        <div className="z-10 bg-indigo-500/60 p-2.5 rounded-2xl shadow-inner">
          <Star className="w-6 h-6 text-amber-300 fill-amber-300" />
        </div>
        <div className="z-10">
          <h4 className="text-xs font-black uppercase tracking-widest text-sky-200">
            Hikmah Hari Ini
          </h4>
          <p className="font-bold text-sm sm:text-base leading-tight text-white mt-0.5">
            "{chapter.moralTakeaway}"
          </p>
        </div>
        <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/10 rounded-full pointer-events-none" />
      </div>

      <p className="text-[10px] text-slate-400 mt-3 text-center px-4 font-semibold">
        Ustadz AI menggunakan Gemini untuk memberikan hikmah akhlak yang baik dan edukatif.
      </p>
    </section>
  );
};
