import { create } from "zustand";

export interface AuthUser {
  name: string;
  email: string;
  avatarUrl: string;
}

interface AuthStore {
  isAuthenticated: boolean;
  isAuthModalVisible: boolean;
  user: AuthUser | null;
  login: (user: AuthUser) => void;
  logout: () => void;
  setAuthModalVisible: (visible: boolean) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isAuthenticated: false,
  isAuthModalVisible: false,
  user: null,
  login: (user) => set({ isAuthenticated: true, user }),
  logout: () => set({ isAuthenticated: false, user: null }),
  setAuthModalVisible: (visible) => set({ isAuthModalVisible: visible }),
}));
