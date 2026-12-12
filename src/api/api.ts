import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { notifications } from "@mantine/notifications";
import { useAuthStore } from "@/store/useAuthStore";
import type { AuthResponse } from "@/types/auth.type";
import router from "../routes/router";

const baseURL = import.meta.env.VITE_API_BASE_URL || "/api";

export const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
  withCredentials: true,
});

const refreshClient = axios.create({
  baseURL,
  timeout: 10000,
  withCredentials: true,
});

const PUBLIC_PATHS = [
  "/auth/login",
  "/auth/register",
  "/auth/forgot-password",
  "/auth/reset-password",
  "/auth/refresh",
  "/auth/logout",
];

const isPublicRequest = (url?: string) => {
  const path = url?.split("?")[0];
  return path ? PUBLIC_PATHS.some((p) => path.endsWith(p)) : false;
};

let refreshPromise: Promise<AuthResponse> | null = null;

export const refreshSession = (): Promise<AuthResponse> => {
  if (!refreshPromise) {
    refreshPromise = refreshClient
      .post<AuthResponse>("/auth/refresh")
      .then(({ data }) => {
        useAuthStore.getState().setSession(data.user, data.accessToken);
        return data;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

const handleSessionExpired = () => {
  const { isAuthenticated, clearSession } = useAuthStore.getState();
  if (!isAuthenticated) return;

  clearSession();

  notifications.show({
    title: "Session expired",
    message: "Your session expired, please login again.",
    color: "red",
  });

  router.navigate("/login");
};

type RetriableRequest = InternalAxiosRequestConfig & { _retry?: boolean };

api.interceptors.request.use((config) => {
  const { accessToken } = useAuthStore.getState();

  if (accessToken && !isPublicRequest(config.url)) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const request = error.config as RetriableRequest | undefined;

    if (
      error.response?.status !== 401 ||
      !request ||
      request._retry ||
      isPublicRequest(request.url) ||
      !useAuthStore.getState().isAuthenticated
    ) {
      return Promise.reject(error);
    }

    request._retry = true;

    const currentToken = useAuthStore.getState().accessToken;
    if (
      currentToken &&
      request.headers.Authorization !== `Bearer ${currentToken}`
    ) {
      return api(request);
    }

    try {
      await refreshSession();
      return api(request);
    } catch (refreshError) {
      if (
        axios.isAxiosError(refreshError) &&
        refreshError.response?.status === 401
      ) {
        handleSessionExpired();
      }
      return Promise.reject(error);
    }
  },
);
