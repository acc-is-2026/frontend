import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { usersService } from "@/services/users.service";

const MIN_SYNC_INTERVAL_MS = 10 * 1000;

export const useUserSync = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) return;

    let lastSyncAt = Date.now();
    let isSyncing = false;

    const syncUser = async () => {
      if (document.visibilityState !== "visible") return;
      if (isSyncing || Date.now() - lastSyncAt < MIN_SYNC_INTERVAL_MS) return;

      isSyncing = true;
      lastSyncAt = Date.now();

      try {
        const freshUser = await usersService.getMe();
        useAuthStore.getState().setUser(freshUser);
      } catch (error) {
        console.error("Failed to sync user data:", error);
      } finally {
        isSyncing = false;
      }
    };

    document.addEventListener("visibilitychange", syncUser);
    window.addEventListener("focus", syncUser);

    return () => {
      document.removeEventListener("visibilitychange", syncUser);
      window.removeEventListener("focus", syncUser);
    };
  }, [isAuthenticated]);
};
