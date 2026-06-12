import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AppState, AppView, ForgeResult, HistoryItem, UserInputs } from './types';

const DEFAULT_USER = {
  name: "Alex Rivera",
  avatar: "https://i.pravatar.cc/128?img=32",
  isPremium: false,
  dailyForgesUsed: 1,
  dailyLimit: 4,
};

interface ViralForgeStore extends AppState {
  // Navigation
  setView: (view: AppView) => void;

  // Forging
  startForge: (inputs: UserInputs) => Promise<void>;
  completeForge: (result: ForgeResult) => void;
  regenerateWithTwist: (twist: string) => Promise<void>;
  resetForge: () => void;

  // History
  saveToHistory: () => void;
  loadFromHistory: (id: string) => void;
  clearHistory: () => void;

  // User & Freemium
  incrementForgeUsage: () => void;
  upgradeToPremium: () => void;

  // Profiles
  addProfile: (name: string, defaults: Partial<UserInputs>) => void;
  setActiveProfile: (id: string | null) => void;

  // Utils
  canForge: () => boolean;
  getRemainingForges: () => number;
}

export const useViralForgeStore = create<ViralForgeStore>()(
  persist(
    (set, get) => ({
      currentView: 'landing',
      currentResult: null,
      history: [],
      user: DEFAULT_USER,
      profiles: [
        { 
          id: 'default', 
          name: 'Main Creator Brand', 
          defaultInputs: { niche: 'Personal brand growth for creators', postingFrequency: '5x-week', viralityGoal: 'maximum-reach' } 
        }
      ],
      activeProfileId: 'default',

      setView: (view) => set({ currentView: view }),

      startForge: async (inputs) => {
        set({ currentView: 'forging' });
        // The actual heavy lifting happens in the page / via API for prod feel
      },

      completeForge: (result) => {
        set({ 
          currentResult: result, 
          currentView: 'results',
          lastForgedAt: new Date().toISOString(),
        });
        // auto-increment usage
        get().incrementForgeUsage();
      },

      regenerateWithTwist: async (twist) => {
        const prev = get().currentResult;
        if (!prev) return;

        set({ currentView: 'forging' });

        // Call API for twist (or local for speed)
        try {
          const res = await fetch('/api/forge', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ previousResult: prev, twist }),
          });
          const data = await res.json();
          if (data.result) {
            set({ currentResult: data.result, currentView: 'results' });
          }
        } catch (e) {
          // graceful fallback - re-use simulator directly in client if API fails
          const { runGrokGodmodeForge } = await import('./grok-godmode');
          const newInputs = { ...prev.inputs, keywords: prev.inputs.keywords + ', ' + twist };
          const fresh = await runGrokGodmodeForge(newInputs);
          set({ currentResult: fresh, currentView: 'results' });
        }
      },

      resetForge: () => {
        set({ currentResult: null, currentView: 'landing' });
      },

      saveToHistory: () => {
        const { currentResult, history } = get();
        if (!currentResult) return;

        const item: HistoryItem = {
          id: currentResult.id,
          createdAt: currentResult.createdAt,
          niche: currentResult.inputs.niche,
          totalPieces: currentResult.stats.totalPieces,
          avgScore: currentResult.stats.avgForgedScore,
          uplift: currentResult.stats.uplift,
          result: currentResult,
        };

        // Avoid duplicates
        const exists = history.some(h => h.id === item.id);
        const newHistory = exists ? history : [item, ...history].slice(0, 24);

        set({ history: newHistory });
      },

      loadFromHistory: (id) => {
        const item = get().history.find(h => h.id === id);
        if (item) {
          set({ currentResult: item.result, currentView: 'results' });
        }
      },

      clearHistory: () => set({ history: [] }),

      incrementForgeUsage: () => {
        const { user } = get();
        set({
          user: {
            ...user,
            dailyForgesUsed: Math.min(user.dailyLimit + (user.isPremium ? 99 : 0), user.dailyForgesUsed + 1),
          }
        });
      },

      upgradeToPremium: () => {
        set((state) => ({
          user: { ...state.user, isPremium: true, dailyLimit: 999 },
        }));
      },

      addProfile: (name, defaults) => {
        const id = 'prof_' + Date.now();
        set((state) => ({
          profiles: [...state.profiles, { id, name, defaultInputs: defaults }],
          activeProfileId: id,
        }));
      },

      setActiveProfile: (id) => set({ activeProfileId: id }),

      canForge: () => {
        const { user } = get();
        return user.isPremium || user.dailyForgesUsed < user.dailyLimit;
      },

      getRemainingForges: () => {
        const { user } = get();
        return Math.max(0, user.dailyLimit - user.dailyForgesUsed);
      },
    }),
    {
      name: 'viralforge-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        history: state.history,
        user: state.user,
        profiles: state.profiles,
        activeProfileId: state.activeProfileId,
      }),
    }
  )
);
