import { notifications } from "@mantine/notifications";
import { showTrackingService } from "@/services/showTracking.service";
import { useTrackingStore } from "@/store/useTrackingStore";
import { useWatchlistStore } from "@/store/useWatchlistStore";
import type { EpisodeRef } from "@/utils/nextEpisode.util";
import { useActionRunner } from "./useActionRunner";
import { episodeKey } from "./useShowTracking";

interface ShowActionsInput {
  tmdbId: number;
  title?: string;
  posterPath?: string | null;
  episodes: EpisodeRef[];
  watchedKeys: Set<string>;
}

export function useShowActions({
  tmdbId,
  title,
  posterPath,
  episodes,
  watchedKeys,
}: ShowActionsInput) {
  const { pending, run } = useActionRunner();

  const setTrackedItem = useTrackingStore((s) => s.setTrackedItem);
  const removeTrackedItem = useTrackingStore((s) => s.removeTrackedItem);
  const setWatchlistStatus = useWatchlistStore((s) => s.setWatchlistStatus);

  const trackedItem = useTrackingStore((s) => s.trackedItems[`TV-${tmdbId}`]);

  const markWatched = () =>
    run(
      "track",
      async () => {
        const tracked = await showTrackingService.trackAllEpisodes({
          tmdbId,
          title,
          posterPath,
          episodes,
        });

        const last = episodes[episodes.length - 1];

        setTrackedItem({
          id: tracked.id,
          tmdbId,
          mediaType: "TV",
          title: tracked.title,
          posterPath: tracked.posterPath,
          status: "COMPLETED",
          lastWatched: {
            season: last?.season ?? null,
            episode: last?.episode ?? null,
            date: new Date().toISOString(),
          },
        });

        setWatchlistStatus(tmdbId, "TV", false);
        notifications.show({
          color: "green",
          message: "Marked the whole show as watched.",
        });
      },
      "Couldn't mark the show as watched.",
    );

  const untrack = () =>
    run(
      "untrack",
      async () => {
        await showTrackingService.removeShow(tmdbId);
        removeTrackedItem(tmdbId, "TV");
        notifications.show({ message: "Removed from watched." });
      },
      "Couldn't remove the show from watched.",
    );

  const toggleDrop = () => {
    if (!trackedItem) return;

    const isDropped = trackedItem.status === "DROPPED";
    const allWatched =
      episodes.length > 0 &&
      episodes.every((e) => watchedKeys.has(episodeKey(e.season, e.episode)));
    const nextStatus = isDropped
      ? allWatched
        ? "COMPLETED"
        : "WATCHING"
      : "DROPPED";

    run(
      "drop",
      async () => {
        const updated = await showTrackingService.updateStatus(
          tmdbId,
          nextStatus,
        );
        setTrackedItem({ ...trackedItem, status: updated.status });
        notifications.show({
          message: isDropped ? "Back to watching." : "Show dropped.",
        });
      },
      "Couldn't update the show.",
    );
  };

  return { pending, markWatched, untrack, toggleDrop };
}
