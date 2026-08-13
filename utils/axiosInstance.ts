import axios from "axios";

declare global {
  interface Window {
    __ENV__?: Record<string, string>;
  }
}

// Path prefixes owned by vms-plus-maintain-d-be. Everything else goes to
// vms-plus-main-be (shared profile / master data). Add a prefix here for
// every new domain module built under vms-plus-maintain-d-be (see
// api/vms-plus-maintain-d-be/main.go for the matching route groups).
const MAINTAIN_D_OWNED_PREFIXES = ["login", "repair-jobs"];

const isMaintainDOwnedPath = (url?: string) => {
  const path = (url || "").replace(/^\/+/, "");
  return MAINTAIN_D_OWNED_PREFIXES.some((prefix) => path.startsWith(prefix));
};

export const getApiConfig = () => {
  const fallback = {
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:28082/api",
    apiKey: process.env.NEXT_PUBLIC_API_KEY || "",
  };

  if (typeof window !== "undefined" && window.__ENV__) {
    return {
      baseURL: window.__ENV__.NEXT_PUBLIC_API_URL || fallback.baseURL,
      apiKey: window.__ENV__.NEXT_PUBLIC_API_KEY || fallback.apiKey,
    };
  }

  return fallback;
};

// vms-plus-main-be, for shared/master-data endpoints.
export const getMainApiConfig = () => {
  const fallback = {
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

const axiosInstance = axios.create({
  headers: {
    accept: "application/json",
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  const { baseURL, apiKey } = isMaintainDOwnedPath(config.url) ? getApiConfig() : getMainApiConfig();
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

export default axiosInstance;
