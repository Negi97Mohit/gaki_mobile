import { create } from "zustand";

export type StreamState = "idle" | "desktop_live";

interface StreamStore {
  state: StreamState;
  toggle: () => void;
  setIdle: () => void;
  setLive: () => void;
}

export const useStreamStore = create<StreamStore>((set) => ({
  state: "idle",
  toggle: () =>
    set((s) => ({
      state: s.state === "idle" ? "desktop_live" : "idle",
    })),
  setIdle: () => set({ state: "idle" }),
  setLive: () => set({ state: "desktop_live" }),
}));
