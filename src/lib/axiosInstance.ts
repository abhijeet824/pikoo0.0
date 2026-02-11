// src/lib/axiosInstance.ts
"use client";

import axios, { AxiosError } from "axios";
import Router from "next/router";

/**
 * Firebase auth user is stored like:
 * key = firebase:authUser:<apiKey>:[DEFAULT]
 * value = {"uid":"...","email":...}
 *
 * We'll scan localStorage for the key prefix and extract uid.
 */
function getFirebaseUidFromLocalStorage(): string | null {
  if (typeof window === "undefined") return null;

  try {
    const prefix = "firebase:authUser:";
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(prefix)) continue;

      const raw = localStorage.getItem(k);
      if (!raw) continue;

      const parsed = JSON.parse(raw);
      const uid = parsed?.uid;
      return typeof uid === "string" && uid.length > 0 ? uid : null;
    }
  } catch {
    // ignore
  }

  return null;
}

const axiosInstance = axios.create({
  baseURL: "https://backend.pikoo.ai", // ✅ your base URL
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Request interceptor: attach uid
axiosInstance.interceptors.request.use(
  (config) => {
    const uid = getFirebaseUidFromLocalStorage();

    if (uid) {
      // pick ONE header name and keep it consistent on backend
      config.headers = config.headers ?? {};
      config.headers["x-firebase-uid"] = uid;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response interceptor: handle 401
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status;

    if (status === 401) {
      // optional: clear local storage / session here
      if (typeof window !== "undefined") {
        Router.push("/");
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
