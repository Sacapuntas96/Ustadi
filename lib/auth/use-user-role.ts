"use client";

import { useEffect, useState } from "react";

export type UserRole = "student" | "tutor";

interface RoleState {
  userId: string;
  role: UserRole | null;
}

export function useUserRole(userId?: string | null) {
  const [state, setState] = useState<RoleState | null>(null);

  useEffect(() => {
    if (!userId) return;

    let ignore = false;

    fetch(`/api/profiles?id=${encodeURIComponent(userId)}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (ignore) return;
        const role =
          Array.isArray(data) &&
          (data[0]?.role === "tutor" || data[0]?.role === "student")
            ? data[0].role
            : null;
        setState({ userId, role });
      })
      .catch(() => {
        if (ignore) return;
        setState({ userId, role: null });
      });

    return () => {
      ignore = true;
    };
  }, [userId]);

  const role = userId && state?.userId === userId ? state.role : null;
  const isLoading = Boolean(userId) && state?.userId !== userId;

  return {
    role,
    isTutor: role === "tutor",
    isStudent: role === "student",
    isLoading,
  };
}
