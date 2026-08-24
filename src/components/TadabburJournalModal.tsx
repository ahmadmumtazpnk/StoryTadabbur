import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import { 
  $tadabburJournal, 
  $isJournalOpen, 
  toggleMissionCompleted, 
  deleteJournalEntry,
  $isCertificateOpen
} from '../stores/storyStore';
import { 
  X, 
  BookMarked, 
  Sparkles, 
  CheckCircle2, 
  Circle, 
  Trash2, 
  Award, 
  Star,
  Clock,
  Send,
  MessageSquare
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const TadabburJournalModal: React.FC = () => {
  const isOpen = useStore($isJournalOpen);
  const journal = useStore($tadabburJournal);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  if (!isOpen) return null;

  const filteredJournal = journal.filter(item => {
    if (filter === 'completed') return item.isMissionCompleted;
    if (filter === 'pending') return !item.isMissionCompleted;
    return true;
  });

  const completedCount = journal.filter(j => j.isMissionCompleted).length;

  const handleToggle = (id: string, currentlyCompleted: boolean) => {
    toggleMissionCompleted(id);
    if (!currentlyCompleted) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl border-b-8 border-r-8 border-indigo-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-800 to-indigo-950 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-400 text-indigo-950 flex items-center justify-center text-xl font-bold shadow-xs">
              📖
            </div>
            <div>
              <h2 className="text-xl font-black">Jurnal Tadabbur Cilik</h2>
              <p className="text-xs text-sky-200 font-medium">
                Koleksi mutiara hikmah & checklist misi kebaikanmu
              </p>
            </div>
          </div>

          <button
            onClick={() => $isJournalOpen.set(false)}
            className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Stats & Filters */}
        <div className="p-4 bg-sky-50/70 border-b border-sky-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-black text-indigo-950">
            <span>Misi Terpenuhi:</span>
            <span className="bg-emerald-500 text-white px-3 py-0.5 rounded-full shadow-xs">
              {completedCount} / {journal.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filter === 'all'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-sky-50 border border-slate-200'
              }`}
            >
              Semua ({journal.length})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filter === 'pending'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-sky-50 border border-slate-200'
              }`}
            >
              Perlu Dikerjakan
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filter === 'completed'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-sky-50 border border-slate-200'
              }`}
            >
              Selesai ⭐
            </button>
          </div>
        </div>

        {/* Content List */}
        <div className="p-6 overflow-y-auto space-y-4 divide-y divide-slate-100">
          {filteredJournal.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-14 h-14 rounded-full bg-sky-50 text-indigo-600 flex items-center justify-center mx-auto text-2xl">
                ✨
              </div>
              <p className="text-base font-black text-indigo-950">
                Belum ada catatan jurnal di kategori ini
              </p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
                Tanyakan sesuatu kepada Ustadz Salman saat membaca cerita, lalu klik "Simpan ke Jurnal Tadabbur"!
              </p>
            </div>
          ) : (
            filteredJournal.map((item) => (
              <div key={item.id} className="pt-4 first:pt-0 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-indigo-900 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-lg">
                      {item.storyTitle}
                    </span>
                    <span className="text-[11px] text-slate-500 font-bold">
                      {item.chapterTitle}
                    </span>
                  </div>

                  <button
                    onClick={() => deleteJournalEntry(item.id)}
                    className="text-slate-400 hover:text-rose-500 transition-colors p-1 cursor-pointer"
                    title="Hapus Catatan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Question */}
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-1">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-wider">Pertanyaanmu:</p>
                  <p className="text-xs sm:text-sm font-bold text-slate-800">
                    "{item.question}"
                  </p>
                </div>

                {/* Answer excerpt */}
                <div className="bg-indigo-50/70 p-4 rounded-2xl border border-indigo-100 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-black text-indigo-900">
                    <span>👳 Nasihat Ustadz Salman:</span>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                    {item.ustadzAnswer}
                  </div>
                </div>

                {/* Mission Checklist Item */}
                <div 
                  onClick={() => handleToggle(item.id, item.isMissionCompleted)}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between gap-3 ${
                    item.isMissionCompleted
                      ? 'bg-amber-50 border-amber-300 text-amber-950 font-bold'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                    {item.isMissionCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 shrink-0" />
                    )}
                    <div>
                      <span className="font-black text-indigo-950">Misi Kebaikan: </span>
                      <span>{item.kindnessMission}</span>
                    </div>
                  </div>

                  <span className={`text-[11px] font-black px-3 py-1 rounded-full whitespace-nowrap shadow-xs ${
                    item.isMissionCompleted
                      ? 'bg-amber-300 text-amber-950'
                      : 'bg-slate-100 text-slate-600'
                  }`}>
                    {item.isMissionCompleted ? 'Selesai (+5 ⭐)' : 'Tandai Selesai'}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={() => {
              $isJournalOpen.set(false);
              $isCertificateOpen.set(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-400 hover:bg-orange-500 text-white font-black text-xs rounded-xl shadow-md shadow-orange-100 ring-2 ring-orange-200 transition-all cursor-pointer"
          >
            <Award className="w-4 h-4 text-amber-100" />
            <span>Lihat Sertifikat Anak Berakhlak</span>
          </button>

          <button
            onClick={() => $isJournalOpen.set(false)}
            className="px-5 py-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-xl border border-indigo-100 transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
