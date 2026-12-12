import { useAsyncData } from "@/hooks/useAsyncData";
import { historyService } from "@/services/history.service";
import type { MediaTypeFilter } from "@/store/useFilterStore";
import type { HistoryItem } from "@/types/tracking.type";

const NO_ITEMS: HistoryItem[] = [];

const useWatchHistory = (mediaType: MediaTypeFilter) => {
  const { data, isLoading, error, retry } = useAsyncData(
    `history-${mediaType}`,
    () => historyService.getWatchHistory(mediaType, 1, 10),
  );

  return {
    items: data?.items ?? NO_ITEMS,
    isLoading,
    error,
    refetch: retry,
  };
};

export default useWatchHistory;
