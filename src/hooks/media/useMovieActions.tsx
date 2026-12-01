import { notifications } from "@mantine/notifications";
import { movieTrackingService } from "@/services/movieTracking.service";
import { useTrackingStore } from "@/store/useTrackingStore";
import { useWatchlistStore } from "@/store/useWatchlistStore";
import { useActionRunner } from "./useActionRunner";

interface MovieActionsInput {
  tmdbId: number;
  title?: string;
  posterPath?: string | null;
}

export function useMovieActions({
  tmdbId,
  title,
  posterPath,
}: MovieActionsInput) {
  const { pending, run } = useActionRunner();

  const setTrackedItem = useTrackingStore((s) => s.setTrackedItem);
  const removeTrackedItem = useTrackingStore((s) => s.removeTrackedItem);
  const setWatchlistStatus = useWatchlistStore((s) => s.setWatchlistStatus);

  const logWatch = (successMessage: string) => {
    run(
      "track",
      async () => {
        const tracked = await movieTrackingService.trackMovie({
          tmdbId,
          title,
          posterPath,
        });

        setTrackedItem({
          id: tracked.id,
          tmdbId,
          mediaType: "MOVIE",
          title: tracked.title,
          posterPath: tracked.posterPath,
          status: "COMPLETED",
          lastWatched: {
            season: null,
            episode: null,
            date: new Date().toISOString(),
          },
        });

        setWatchlistStatus(tmdbId, "MOVIE", false);
        notifications.show({ color: "green", message: successMessage });
      },
      "Couldn't mark the movie as watched.",
    );
  };

  const untrack = () =>
    run(
      "untrack",
      async () => {
        await movieTrackingService.removeMovie(tmdbId);
        removeTrackedItem(tmdbId, "MOVIE");
        notifications.show({ message: "Removed from watched." });
      },
      "Couldn't remove the movie from watched.",
    );

  return {
    pending,
    markWatched: () => logWatch("Marked as watched."),
    watchAgain: () => logWatch("Logged another watch."),
    untrack,
  };
}
