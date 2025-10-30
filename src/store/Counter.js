import { create } from "zustand";

const useCounter = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  defaultCount: () => set((state) => ({ count: (state.count = 0) })),
}));

export default useCounter;
