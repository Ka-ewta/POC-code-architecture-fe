import mainApiInstance from "@/utils/mainApiInstance";
import type { Profile } from "@/app/types/profile-type";

// NEXT_PUBLIC_MAIN_API_URL already includes the "/api" prefix (same
// convention as vms-plus-main-fe's own NEXT_PUBLIC_CLIENT_API_HOST), so calls
// here are relative to that, e.g. "/login/profile" -> ".../api/login/profile".
export const fetchProfile = () => mainApiInstance.get<Profile>("/login/profile");

export const getMainAppUrl = () => {
  if (typeof window !== "undefined" && window.__ENV__?.NEXT_PUBLIC_MAIN_APP_URL) {
    return window.__ENV__.NEXT_PUBLIC_MAIN_APP_URL;
  }
  return process.env.NEXT_PUBLIC_MAIN_APP_URL || "/";
};
