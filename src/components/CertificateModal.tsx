import React from 'react';
import { useStore } from '@nanostores/react';
import { 
  $userProfile, 
  $isCertificateOpen, 
  $tadabburJournal 
} from '../stores/storyStore';
import { Award, Sparkles, X, Printer, Star, Heart, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export const CertificateModal: React.FC = () => {
  const isOpen = useStore($isCertificateOpen);
  const profile = useStore($userProfile);
  const journal = useStore($tadabburJournal);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const completedMissions = journal.filter(j => j.isMissionCompleted).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border-4 border-amber-300 p-6 sm:p-10 flex flex-col overflow-hidden relative animate-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={() => $isCertificateOpen.set(false)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer print:hidden"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Certificate Printable Area */}
        <div className="border-4 border-double border-indigo-700 rounded-2xl p-6 sm:p-8 text-center space-y-5 bg-gradient-to-b from-amber-50/40 via-white to-sky-50/30 relative overflow-hidden">
          {/* Top Badge */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 to-amber-200 border-2 border-amber-500 mx-auto flex items-center justify-center text-3xl shadow-md">
            🏆
          </div>

          <div className="space-y-1">
            <span className="text-xs font-black uppercase tracking-widest text-indigo-900 bg-amber-200 px-3.5 py-1 rounded-full border border-amber-300 shadow-xs">
              SERTIFIKAT KELULUSAN TADABBUR
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-indigo-950 pt-2 tracking-tight">
              Anak Sholeh & Penuntut Hikmah
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Diberikan atas kesungguhan mempelajari akhlak mulia dan mengamalkan misi kebaikan
            </p>
          </div>

          {/* Recipient Name */}
          <div className="py-2">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Diberikan kepada:</p>
            <h3 className="text-2xl sm:text-4xl font-black text-indigo-900 tracking-tight underline decoration-amber-400 underline-offset-8">
              {profile.name}
            </h3>
            <p className="text-sm font-black text-slate-600 mt-1">
              ({profile.grade})
            </p>
          </div>

          {/* Achievement Summary Pill */}
          <div className="grid grid-cols-3 gap-2.5 py-2 max-w-md mx-auto">
            <div className="bg-white/90 p-2.5 rounded-2xl border-2 border-amber-200 shadow-xs">
              <p className="text-[10px] text-slate-500 font-black uppercase">Bintang Diraih</p>
              <p className="text-base font-black text-amber-600">⭐ {profile.stars}</p>
            </div>
            <div className="bg-white/90 p-2.5 rounded-2xl border-2 border-indigo-100 shadow-xs">
              <p className="text-[10px] text-slate-500 font-black uppercase">Bab Selesai</p>
              <p className="text-base font-black text-indigo-700">📖 {profile.completedChapters.length}</p>
            </div>
            <div className="bg-white/90 p-2.5 rounded-2xl border-2 border-emerald-100 shadow-xs">
              <p className="text-[10px] text-slate-500 font-black uppercase">Misi Kebaikan</p>
              <p className="text-base font-black text-emerald-600">🌟 {completedMissions}</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 max-w-md mx-auto leading-relaxed italic font-medium">
            "Semoga senantiasa menjadi penyejuk hati orang tua, berbudi pekerti luhur, dan menebarkan kasih sayang serta kejujuran kepada sesama."
          </p>

          {/* Signatures */}
          <div className="pt-6 border-t-2 border-dashed border-slate-200 flex items-center justify-between text-xs text-slate-600 px-4">
            <div className="text-center">
              <div className="font-arabic text-indigo-900 font-bold text-sm">أستاذ سلمان</div>
              <p className="font-black text-slate-900 mt-1">Ustadz Salman AI</p>
              <p className="text-[10px] text-slate-500 font-medium">Pembimbing StoryTadabbur</p>
            </div>

            <div className="text-center">
              <span className="text-xl">🌟</span>
              <p className="font-black text-slate-900 mt-1">{new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              <p className="text-[10px] text-slate-500 font-medium">Tanggal Pencapaian</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-between gap-3 print:hidden">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-400 hover:bg-orange-500 text-white font-black text-xs rounded-xl shadow-md shadow-orange-100 ring-2 ring-orange-200 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Sertifikat</span>
          </button>
          <button
            onClick={() => $isCertificateOpen.set(false)}
            className="px-5 py-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-xl border border-indigo-100 transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
