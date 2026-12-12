import { useMemo } from "react";
import { useAsyncData } from "@/hooks/useAsyncData";
import { showTrackingService } from "@/services/showTracking.service";
import { useTrackingStore } from "@/store/useTrackingStore";
import type { TrackedMediaDetails } from "@/types/tracking.type";

export const episodeKey = (season: number, episode: number) =>
  `${season}-${episode}`;

const countWatchedEpisodes = (history: TrackedMediaDetails["watchHistory"]) =>
  new Set(
    history
      .filter((h) => h.seasonNumber && h.episodeNumber != null)
      .map((h) => `${h.seasonNumber}-${h.episodeNumber}`),
  ).size;

export function useShowTracking(tmdbId: number) {
  const trackedItem = useTrackingStore(
    (state) => state.trackedItems[`TV-${tmdbId}`],
  );

  const status = trackedItem?.status ?? null;
  const lastWatchedKey = String(trackedItem?.lastWatched?.date ?? "");

  const { data, retry } = useAsyncData(
    status ? `show-tracking-${tmdbId}-${status}-${lastWatchedKey}` : null,
    () => showTrackingService.getShow(tmdbId),
    { keepPreviousData: true },
  );

  const watchedKeys = useMemo(
    () =>
      new Set(
        (data?.watchHistory ?? [])
          .filter((h) => h.seasonNumber != null && h.episodeNumber != null)
          .map((h) => episodeKey(h.seasonNumber!, h.episodeNumber!)),
      ),
    [data],
  );

  return {
    status,
    watchedEpisodes: data ? countWatchedEpisodes(data.watchHistory) : null,
    watchedKeys,
    watchHistory: data?.watchHistory ?? [],
    refresh: retry,
  };
}
