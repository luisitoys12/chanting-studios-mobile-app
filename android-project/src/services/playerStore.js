import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const usePlayerStore = create(
  persist(
    (set, get) => ({
      currentStation: null,
      isPlaying: false,
      volume: 1.0,
      
      playStation: (station) => {
        const { currentStation } = get();
        if (currentStation?.id === station.id) {
          set({ isPlaying: !get().isPlaying });
        } else {
          set({ currentStation: station, isPlaying: true });
        }
      },
      
      play: () => set({ isPlaying: true }),
      
      pause: () => set({ isPlaying: false }),
      
      togglePlay: () => set({ isPlaying: !get().isPlaying }),
      
      stop: () => set({ isPlaying: false, currentStation: null }),
      
      setVolume: (volume) => set({ volume }),
    }),
    {
      name: 'player-storage',
      partialize: (state) => ({
        currentStation: state.currentStation,
        volume: state.volume,
      }),
    }
  )
);