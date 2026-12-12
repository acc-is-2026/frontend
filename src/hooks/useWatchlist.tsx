import { useAsyncData } from "@/hooks/useAsyncData";
import { watchlistService } from "@/services/watchlist.service";
import type { MediaTypeFilter } from "@/store/useFilterStore";
import type { NormalizedMedia } from "@/utils/media.util";

const NO_ITEMS: NormalizedMedia[] = [];

const useWatchlist = (mediaType: MediaTypeFilter) => {
  const { data, isLoading, error, retry } = useAsyncData(
    `watchlist-${mediaType}`,
    () => watchlistService.getWatchlist(mediaType, 1, 10),
  );

  return {
    items: data?.items ?? NO_ITEMS,
    isLoading,
    error,
    refetch: retry,
  };
};

export default useWatchlist;
