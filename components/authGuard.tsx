"use client";

import { useEffect } from "react";
import { useProfile } from "@/contexts/profileContext";
import { getMainAppUrl } from "@/services/authService";

// This app has no login page of its own: it relies on vms-plus-main-fe having
// already signed the user in on the same origin. If there is no session by
// the time the profile finishes loading, bounce back to main to log in.
export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { loading, isAuthenticated } = useProfile();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      window.location.href = getMainAppUrl();
    }
  }, [loading, isAuthenticated]);

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
