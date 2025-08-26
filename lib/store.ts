import { create } from 'zustand'

type CounterState = {
  count: number
  inc: () => void
  reset: () => void
};

export const useCounterStore = create<CounterState>()((set) => ({
  count: 1,
  inc: () => set((state) => ({ count: state.count + 1 })),
  reset: () => set({ count: 0 }),
}));

