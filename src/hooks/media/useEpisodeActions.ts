import { notifications } from "@mantine/notifications";
import { showTrackingService } from "@/services/showTracking.service";
import { useTrackingStore } from "@/store/useTrackingStore";
import { useWatchlistStore } from "@/store/useWatchlistStore";
import type { EpisodeRef } from "@/utils/nextEpisode.util";
import { episodeKey } from "./useShowTracking";
import { useActionRunner } from "./useActionRunner";

interface EpisodeActionsInput {
  tmdbId: number;
  title?: string;
  posterPath?: string | null;
  season: number;
  episode: number;
  airedEpisodes: EpisodeRef[];
  watchedKeys: Set<string>;
  onUntracked?: () => void;
}

export function useEpisodeActions({
  tmdbId,
  title,
  posterPath,
  season,
  episode,
  airedEpisodes,
  watchedKeys,
  onUntracked,
}: EpisodeActionsInput) {
  const { pending, run } = useActionRunner();

  const setTrackedItem = useTrackingStore((s) => s.setTrackedItem);
  const removeTrackedItem = useTrackingStore((s) => s.removeTrackedItem);
  const setWatchlistStatus = useWatchlistStore((s) => s.setWatchlistStatus);

  const logWatch = (successMessage: string) =>
    run(
      "track",
      async () => {
        const watched = new Set(watchedKeys).add(episodeKey(season, episode));
        const isCompleted =
          airedEpisodes.length > 0 &&
          airedEpisodes.every((e) =>
            watched.has(episodeKey(e.season, e.episode)),
          );
        const status = isCompleted ? "COMPLETED" : "WATCHING";

        const tracked = await showTrackingService.trackEpisode({
          tmdbId,
          title,
          posterPath,
          season,
          episode,
          status,
        });

        setTrackedItem({
          id: tracked.id,
          tmdbId,
          mediaType: "TV",
          title: tracked.title,
          posterPath: tracked.posterPath,
          status,
          lastWatched: { season, episode, date: new Date().toISOString() },
        });

        if (isCompleted) setWatchlistStatus(tmdbId, "TV", false);
        notifications.show({ color: "green", message: successMessage });
      },
      "Couldn't mark the episode as watched.",
    );

  const untrack = () =>
    run(
      "untrack",
      async () => {
        const tracked = await showTrackingService.untrackEpisode(
          tmdbId,
          season,
          episode,
        );

        if (tracked) setTrackedItem(tracked);
        else removeTrackedItem(tmdbId, "TV");

        onUntracked?.();
        notifications.show({ message: "Removed from watched." });
      },
      "Couldn't remove the episode from watched.",
    );

  return {
    pending,
    markWatched: () => logWatch("Episode marked as watched."),
    watchAgain: () => logWatch("Logged another watch."),
    untrack,
  };
}
