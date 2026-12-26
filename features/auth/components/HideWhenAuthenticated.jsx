"use client";

import { useAuthStore } from "@/stores/useAuthStore";

export default function HideWhenAuthenticated({ children }) {
  const currentUser = useAuthStore((state) => state.currentUser);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  if (hasHydrated && currentUser) {
    return null;
  }

  return children;
}
