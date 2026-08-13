import axios from "axios";

declare global {
  interface Window {
    __ENV__?: Record<string, string>;
  }
}

// Points at vms-plus-main-be, so this app can reuse the same session
// (localStorage accessToken, shared with main-fe on the same origin) for
// endpoints that main already owns, e.g. profile.
export const getMainApiConfig = () => {
  const fallback = {
    // Matches vms-plus-main-fe's own NEXT_PUBLIC_CLIENT_API_HOST convention
    // (host + "/api"); in uat/prod this is set to the relative "/api" since
    // this app is mounted on the same origin as main behind the ingress.
    baseURL: process.env.NEXT_PUBLIC_MAIN_API_URL || "http://localhost:2201/api",
    apiKey: process.env.NEXT_PUBLIC_MAIN_API_KEY || process.env.NEXT_PUBLIC_API_KEY || "",
  };

  if (typeof window !== "undefined" && window.__ENV__) {
    return {
      baseURL: window.__ENV__.NEXT_PUBLIC_MAIN_API_URL || fallback.baseURL,
      apiKey:
        window.__ENV__.NEXT_PUBLIC_MAIN_API_KEY ||
        window.__ENV__.NEXT_PUBLIC_API_KEY ||
        fallback.apiKey,
    };
  }

  return fallback;
};

const mainApiInstance = axios.create({
  headers: {
    accept: "application/json",
    "Content-Type": "application/json",
  },
});

mainApiInstance.interceptors.request.use((config) => {
  const { baseURL, apiKey } = getMainApiConfig();
  config.baseURL = baseURL;
  config.headers["X-ApiKey"] = apiKey;

  if (typeof window !== "undefined") {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

export default mainApiInstance;
