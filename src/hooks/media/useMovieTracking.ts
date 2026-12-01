import { useAsyncData } from "@/hooks/useAsyncData";
import { movieTrackingService } from "@/services/movieTracking.service";
import { useTrackingStore } from "@/store/useTrackingStore";

export function useMovieTracking(tmdbId: number) {
  const trackedItem = useTrackingStore(
    (state) => state.trackedItems[`MOVIE-${tmdbId}`],
  );

  const status = trackedItem?.status ?? null;
  const lastWatchedKey = String(trackedItem?.lastWatched?.date ?? "");

  const { data } = useAsyncData(
    status ? `movie-tracking-${tmdbId}-${status}-${lastWatchedKey}` : null,
    () => movieTrackingService.getMovie(tmdbId),
    { keepPreviousData: true },
  );

  const history = data?.watchHistory ?? [];

  return {
    status,
    watchCount: history.length,
    lastWatchedAt:
      history[0]?.watchedAt ?? trackedItem?.lastWatched?.date ?? null,
  };
}
