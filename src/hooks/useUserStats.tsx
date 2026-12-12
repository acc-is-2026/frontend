import { useAsyncData } from "@/hooks/useAsyncData";
import { userActivityService } from "@/services/userActivity.service";

const useUserStats = () => {
  const { data, isLoading, error, retry } = useAsyncData("user-stats", () =>
    userActivityService.getUserStats(),
  );

  return { stats: data, isLoading, error, refetch: retry };
};

export default useUserStats;
