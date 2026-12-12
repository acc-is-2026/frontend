import { useAsyncData } from "@/hooks/useAsyncData";
import { userActivityService } from "@/services/userActivity.service";
import type { MediaTypeFilter } from "@/store/useFilterStore";
import { useTrackingStore } from "@/store/useTrackingStore";
import type { ContinueWatchingItem } from "@/types/tracking.type";

const NO_ITEMS: ContinueWatchingItem[] = [];

const useWatching = (mediaType: MediaTypeFilter) => {
  const syncVersion = useTrackingStore((state) => state.syncVersion);

  const { data, isLoading, error, retry } = useAsyncData(
    `continue-watching-${mediaType}-${syncVersion}`,
    async () => {
      const { items } = await userActivityService.getContinueWatching(
        mediaType,
        1,
        10,
      );
      return { mediaType, items };
    },
    { keepPreviousData: true },
  );

  const current = data?.mediaType === mediaType ? data : null;

  return {
    items: current?.items ?? NO_ITEMS,
    isLoading: isLoading && !current,
    error,
    refetch: retry,
  };
};

export default useWatching;
