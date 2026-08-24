import React, { useState } from 'react';
import { useStore } from '@nanostores/react';
import { 
  $userProfile, 
  $isProfileOpen, 
  updateUserProfile,
  toggleAutoSpeech,
  $isCertificateOpen
} from '../stores/storyStore';
import { 
  X, 
  User, 
  Sparkles, 
  Star, 
  Award, 
  Volume2, 
  Check, 
  Flame, 
  BookOpen, 
  ShieldCheck 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ProfileModal: React.FC = () => {
  const isOpen = useStore($isProfileOpen);
  const profile = useStore($userProfile);

  const [name, setName] = useState(profile.name);
  const [grade, setGrade] = useState(profile.grade);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen) return null;

  const avatars = ['🌟', '🕊️', '🌴', '🍯', '🏮', '🕌', '📖', '🦁', '🌿', '🌱'];
  const grades = [
    'SD Kelas 1',
    'SD Kelas 2',
    'SD Kelas 3',
    'SD Kelas 4',
    'SD Kelas 5',
    'SD Kelas 6',
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: name.trim() || 'Ahmad Sholeh',
      grade,
      avatar,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border-b-8 border-r-8 border-indigo-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-800 via-indigo-900 to-indigo-950 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-2xl shadow-inner">
              {avatar}
            </div>
            <div>
              <h2 className="text-xl font-black">Profil Pembaca Cilik</h2>
              <p className="text-xs text-sky-200 font-medium">
                Atur nama, kelas, dan lihat bintang prestasimu
              </p>
            </div>
          </div>

          <button
            onClick={() => $isProfileOpen.set(false)}
            className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-6 space-y-5 overflow-y-auto max-h-[75vh]">
          {/* Stars & Streak Overview */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-3.5 flex items-center gap-3">
              <span className="text-2xl">⭐</span>
              <div>
                <p className="text-[10px] text-amber-800 font-black uppercase tracking-wider">Bintang Kebaikan</p>
                <p className="text-lg font-black text-amber-950">{profile.stars}</p>
              </div>
            </div>

            <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-3.5 flex items-center gap-3">
              <span className="text-2xl">🔥</span>
              <div>
                <p className="text-[10px] text-orange-800 font-black uppercase tracking-wider">Streak Belajar</p>
                <p className="text-lg font-black text-orange-950">{profile.readingStreak} Hari</p>
              </div>
            </div>
          </div>

          {/* Child Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-black text-indigo-950 uppercase tracking-wider">
              Nama Panggilan Anak:
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Ahmad, Fatimah, Zaid"
              className="w-full bg-slate-50 border-2 border-indigo-100 focus:border-indigo-400 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-indigo-200 transition-all"
              required
            />
          </div>

          {/* Elementary Grade Selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-black text-indigo-950 uppercase tracking-wider">
              Kelas Sekolah Dasar (SD):
            </label>
            <div className="grid grid-cols-3 gap-2">
              {grades.map((g) => (
                <button
                  type="button"
                  key={g}
                  onClick={() => setGrade(g)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    grade === g
                      ? 'bg-indigo-600 text-white shadow-xs scale-102 font-black'
                      : 'bg-slate-50 text-slate-700 hover:bg-sky-50 border border-slate-200'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Avatar Picker */}
          <div className="space-y-1.5">
            <label className="text-xs font-black text-indigo-950 uppercase tracking-wider">
              Pilih Karakter Avatar:
            </label>
            <div className="flex flex-wrap gap-2">
              {avatars.map((av) => (
                <button
                  type="button"
                  key={av}
                  onClick={() => setAvatar(av)}
                  className={`w-11 h-11 rounded-2xl text-xl flex items-center justify-center transition-all cursor-pointer ${
                    avatar === av
                      ? 'bg-amber-400 border-2 border-indigo-600 scale-110 shadow-sm'
                      : 'bg-slate-50 hover:bg-sky-50 border border-slate-200'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          {/* Audio Narration Preference Toggle */}
          <div className="bg-sky-50/70 p-4 rounded-2xl border border-sky-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Volume2 className="w-5 h-5 text-indigo-600" />
              <div>
                <p className="text-xs font-black text-indigo-950">
                  Otomatis Baca Jawaban Ustadz
                </p>
                <p className="text-[11px] text-slate-500 font-medium">
                  Bacakan nasihat Ustadz AI dengan suara ramah
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleAutoSpeech()}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                profile.autoSpeechNarration ? 'bg-emerald-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  profile.autoSpeechNarration ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Save Button */}
          <div className="pt-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                $isProfileOpen.set(false);
                $isCertificateOpen.set(true);
              }}
              className="text-xs font-bold text-amber-800 hover:text-amber-900 flex items-center gap-1 cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-500" />
              <span>Buka Sertifikat Kelulusan</span>
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 bg-orange-400 hover:bg-orange-500 text-white font-black text-xs rounded-xl shadow-md shadow-orange-100 ring-2 ring-orange-200 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {isSaved ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Tersimpan!</span>
                </>
              ) : (
                <span>Simpan Perubahan</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
