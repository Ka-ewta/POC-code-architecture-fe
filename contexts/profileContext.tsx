"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { fetchProfile } from "@/services/authService";
import type { Profile } from "@/app/types/profile-type";

export type { Profile } from "@/app/types/profile-type";

type ProfileContextValue = {
  profile: Profile | null;
  setProfile: (profile: Profile | null) => void;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
};

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // accessToken is written to localStorage by vms-plus-main-fe on login.
    // Because this app is mounted on the same origin (subpath /maintain-d),
    // it is already available here without a separate login step.
    const accessToken = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;

    if (!accessToken) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    const loadProfile = async () => {
      try {
        setLoading(true);
        const response = await fetchProfile();
        if (!cancelled) {
          setProfile(response.data);
        }
      } catch (err) {
        console.error("Failed to load profile:", err);
        if (!cancelled) {
          setError("Failed to load user profile");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(
    () => ({
      profile,
      setProfile,
      loading,
      error,
      isAuthenticated: Boolean(profile),
    }),
    [profile, loading, error],
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error("useProfile must be used within ProfileProvider");
  }
  return context;
}
