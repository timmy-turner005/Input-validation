"use client";

import { create } from "zustand";

export const useUIStore = create((set) => ({
  activeModal: null,
  authNotice: null,

  openModal: (modalName) => set({ activeModal: modalName }),
  closeModal: () => set({ activeModal: null }),
  setAuthNotice: (message) => set({ authNotice: message }),
  clearAuthNotice: () => set({ authNotice: null }),
}));
