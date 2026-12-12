import { api, refreshSession } from "@/api/api";
import { useAuthStore } from "../store/useAuthStore";
import type {
  AuthResponse,
  LoginDTO,
  MessageResponse,
  RegisterDTO,
  ResetPasswordData,
} from "@/types/auth.type";

let bootstrapPromise: Promise<void> | null = null;

export const authService = {
  login: async (credentials: LoginDTO): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>("/auth/login", credentials);
    useAuthStore.getState().setSession(data.user, data.accessToken);
    return data;
  },

  register: async (credentials: RegisterDTO): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>(
      "/auth/register",
      credentials,
    );
    useAuthStore.getState().setSession(data.user, data.accessToken);
    return data;
  },

  logout: async (): Promise<void> => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      useAuthStore.getState().clearSession();
    }
  },

  bootstrap: (): Promise<void> => {
    if (!bootstrapPromise) {
      bootstrapPromise = (async () => {
        try {
          localStorage.removeItem("auth-storage");
        } catch {
          // localStorage can be blocked by the browser
        }

        try {
          await refreshSession();
        } catch {
          // no active session, the user stays logged out
        } finally {
          useAuthStore.getState().finishInitializing();
        }
      })();
    }

    return bootstrapPromise;
  },

  forgotPassword: async (email: string): Promise<MessageResponse> => {
    const response = await api.post<MessageResponse>("/auth/forgot-password", {
      email,
    });
    return response.data;
  },

  resetPassword: async (data: ResetPasswordData): Promise<MessageResponse> => {
    const response = await api.post<MessageResponse>(
      "/auth/reset-password",
      data,
    );
    useAuthStore.getState().clearSession();
    return response.data;
  },
};
