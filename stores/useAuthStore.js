"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const DEMO_CREDENTIALS = {
  email: "demo@turnersforms.com",
  password: "password123",
};

const DEMO_USER = {
  id: "demo-user",
  email: DEMO_CREDENTIALS.email,
  password: DEMO_CREDENTIALS.password,
  firstName: "Alex",
  lastName: "Turner",
  role: "founder",
  acquisition: ["google", "friend"],
  terms: true,
  createdAt: "2026-01-15T10:00:00.000Z",
};

function sanitizeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
    acquisition: user.acquisition,
    terms: user.terms,
    createdAt: user.createdAt,
  };
}

export const useAuthStore = create(
  persist(
    (set, get) => ({
      users: [DEMO_USER],
      currentUser: null,
      hasHydrated: false,

      setHasHydrated: (value) => set({ hasHydrated: value }),

      registerUser: (data) => {
        const exists = get().users.some((u) => u.email === data.email);
        if (exists) {
          return {
            ok: false,
            errors: { email: "An account with this email already exists." },
          };
        }

        const newUser = {
          id: `user-${Date.now()}`,
          email: data.email,
          password: data.password,
          firstName: data.firstName,
          lastName: data.lastName,
          role: data.role,
          acquisition: data.acquisition,
          terms: data.terms,
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          users: [...state.users, newUser],
        }));

        return { ok: true, user: sanitizeUser(newUser) };
      },

      authenticateUser: ({ email, password }) => {
        const matchedUser = get().users.find((u) => u.email === email);

        if (!matchedUser) {
          return {
            ok: false,
            errors: {
              general:
                "No account found for this email. Sign up first or try the demo account.",
            },
          };
        }

        if (matchedUser.password !== password) {
          return {
            ok: false,
            errors: { password: "Incorrect password. Please try again." },
          };
        }

        const safeUser = sanitizeUser(matchedUser);
        set({ currentUser: safeUser });
        return { ok: true, user: safeUser };
      },

      updateCurrentUser: (updates) => {
        const current = get().currentUser;
        if (!current) {
          return { ok: false, errors: { general: "Not signed in." } };
        }

        const updatedCurrent = {
          ...current,
          firstName: updates.firstName,
          lastName: updates.lastName,
          role: updates.role,
          acquisition: updates.acquisition,
        };

        set((state) => ({
          currentUser: updatedCurrent,
          users: state.users.map((u) =>
            u.id === current.id
              ? {
                  ...u,
                  firstName: updates.firstName,
                  lastName: updates.lastName,
                  role: updates.role,
                  acquisition: updates.acquisition,
                }
              : u
          ),
        }));

        return { ok: true, user: updatedCurrent };
      },

      logout: () => set({ currentUser: null }),
    }),
    {
      name: "turners-forms-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        users: state.users,
        currentUser: state.currentUser,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
