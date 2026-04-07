import { create } from "zustand";

interface AuthStore {
  isAuthenticated: boolean;
  isAuthModalVisible: boolean;
  login: () => void;
  logout: () => void;
  setAuthModalVisible: (visible: boolean) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isAuthenticated: false,
  isAuthModalVisible: false,
  login: () => set({ isAuthenticated: true }),
  logout: () => set({ isAuthenticated: false }),
  setAuthModalVisible: (visible) => set({ isAuthModalVisible: visible }),
}));
