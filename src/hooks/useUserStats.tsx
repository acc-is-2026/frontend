import { userActivityService } from "@/services/userActivity.service";
import type { UserStats } from "@/types/tracking.type";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import { useCallback, useEffect, useState } from "react";

const useUserStats = () => {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchStats = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await userActivityService.getUserStats();
      setStats(response);
    } catch (err) {
      console.error("Get user stats error:", err);
      setError(getErrorMessage(err, "Something went wrong. Try again..."));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return {
    stats,
    isLoading,
    error,
    refetch: fetchStats,
  };
};

export default useUserStats;
