import { atom, map } from 'nanostores';
import { UserProfile, TadabburJournalEntry, FontSizeOption } from '../types';
import { STORIES } from '../data/stories';

const USER_STORAGE_KEY = 'storytadabbur_user_profile_v1';
const JOURNAL_STORAGE_KEY = 'storytadabbur_journal_v1';

// Initial user profile
const defaultUserProfile: UserProfile = {
  name: 'Ahmad Sholeh',
  grade: 'SD Kelas 3',
  avatar: '🌟',
  stars: 5,
  readingStreak: 2,
  lastReadDate: new Date().toISOString().split('T')[0],
  completedStories: [],
  completedChapters: [],
  fontSize: 'normal',
  autoSpeechNarration: false,
};

function getStoredProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) {
      return { ...defaultUserProfile, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.error('Failed to parse stored user profile', e);
  }
  return defaultUserProfile;
}

function getStoredJournal(): TadabburJournalEntry[] {
  try {
    const raw = localStorage.getItem(JOURNAL_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Failed to parse stored journal', e);
  }
  return [
    {
      id: 'initial-journal-1',
      timestamp: new Date().toISOString(),
      storyId: 'kejujuran-pedagang-madu',
      storyTitle: 'Kejujuran Pedagang Madu di Kota Damaskus',
      chapterTitle: 'Pasar Pagi dan Botol Madu Terakhir',
      question: 'Ustadz, kenapa kita harus selalu jujur walau sedang takut?',
      ustadzAnswer: `Assalamu'alaikum adik yang sholeh! 🌟

Kejujuran itu seperti lentera terang di dalam dada kita. Meskipun terkadang terasa berat atau kita takut dimarahi, Allah SWT sangat mencintai anak yang berani berkata jujur. Ketahuilah bahwa kejujuran akan membawa keselamatan dan ketenangan batin, sedangkan kebohongan hanya akan membuat hati kita gelisah.

💡 Mutiara Hikmah:
"Katakanlah kebenaran walau terasa pahit, karena kejujuran menuntun menuju kebaikan dan surga."

🌟 Misi Kebaikan Hari Ini:
Yuk, katakan terima kasih dan puji kebaikan saudaramu atau teman sekelasmu hari ini dengan tulus!`,
      kindnessMission: 'Katakan hal yang sebenarnya kepada guru atau orang tua hari ini dengan sopan dan berani!',
      isMissionCompleted: true,
    }
  ];
}

// Stores
export const $userProfile = map<UserProfile>(getStoredProfile());
export const $tadabburJournal = atom<TadabburJournalEntry[]>(getStoredJournal());
export const $activeStoryId = atom<string | null>(STORIES[0].id);
export const $activeChapterIndex = atom<number>(0);
export const $isJournalOpen = atom<boolean>(false);
export const $isProfileOpen = atom<boolean>(false);
export const $isCertificateOpen = atom<boolean>(false);

// Auto-save listeners
$userProfile.subscribe((val) => {
  try {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(val));
  } catch (e) {
    console.error('Failed to save user profile to storage', e);
  }
});

$tadabburJournal.subscribe((val) => {
  try {
    localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(val));
  } catch (e) {
    console.error('Failed to save journal to storage', e);
  }
});

// Actions
export function setActiveStory(storyId: string | null, chapterIndex: number = 0) {
  $activeStoryId.set(storyId);
  $activeChapterIndex.set(chapterIndex);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function setActiveChapterIndex(index: number) {
  $activeChapterIndex.set(index);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function updateUserProfile(updates: Partial<UserProfile>) {
  const current = $userProfile.get();
  $userProfile.set({ ...current, ...updates });
}

export function setFontSize(fontSize: FontSizeOption) {
  const current = $userProfile.get();
  $userProfile.set({ ...current, fontSize });
}

export function toggleAutoSpeech(enabled?: boolean) {
  const current = $userProfile.get();
  const autoSpeechNarration = enabled !== undefined ? enabled : !current.autoSpeechNarration;
  $userProfile.set({ ...current, autoSpeechNarration });
}

export function addStars(count: number) {
  const current = $userProfile.get();
  $userProfile.set({ ...current, stars: current.stars + count });
}

export function markChapterCompleted(storyId: string, chapterId: string) {
  const current = $userProfile.get();
  const key = `${storyId}:${chapterId}`;
  if (!current.completedChapters.includes(key)) {
    const completedChapters = [...current.completedChapters, key];
    
    // Check if whole story is completed
    const story = STORIES.find(s => s.id === storyId);
    let completedStories = [...current.completedStories];
    if (story) {
      const allChaptersDone = story.chapters.every(ch => 
        completedChapters.includes(`${storyId}:${ch.id}`)
      );
      if (allChaptersDone && !completedStories.includes(storyId)) {
        completedStories.push(storyId);
      }
    }

    $userProfile.set({
      ...current,
      completedChapters,
      completedStories,
      stars: current.stars + 2, // reward for completing chapter
    });
  }
}

export function saveJournalEntry(entry: Omit<TadabburJournalEntry, 'id' | 'timestamp'>) {
  const newEntry: TadabburJournalEntry = {
    ...entry,
    id: `journal-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
    timestamp: new Date().toISOString(),
  };
  const current = $tadabburJournal.get();
  $tadabburJournal.set([newEntry, ...current]);
  addStars(3); // reward for asking and reflecting with Ustadz AI
}

export function toggleMissionCompleted(journalId: string) {
  const current = $tadabburJournal.get();
  const updated = current.map(item => {
    if (item.id === journalId) {
      const nextState = !item.isMissionCompleted;
      if (nextState) {
        addStars(5); // bonus for fulfilling kindness mission
      }
      return { ...item, isMissionCompleted: nextState };
    }
    return item;
  });
  $tadabburJournal.set(updated);
}

export function deleteJournalEntry(journalId: string) {
  const current = $tadabburJournal.get();
  $tadabburJournal.set(current.filter(item => item.id !== journalId));
}
