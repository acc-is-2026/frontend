import { useState } from "react";
import { notifications } from "@mantine/notifications";
import { watchlistService } from "@/services/watchlist.service";
import { useWatchlistStore } from "@/store/useWatchlistStore";
import { getErrorMessage } from "@/utils/getErrorMessage.util";

interface WatchlistToggleInput {
  tmdbId: number;
  mediaType: "MOVIE" | "TV";
  title?: string;
  posterPath?: string | null;
}

export function useWatchlistToggle({
  tmdbId,
  mediaType,
  title,
  posterPath,
}: WatchlistToggleInput) {
  const inWatchlist = useWatchlistStore(
    (state) => !!state.watchlistItems[`${mediaType}-${tmdbId}`],
  );
  const setWatchlistStatus = useWatchlistStore((s) => s.setWatchlistStatus);
  const [isPending, setIsPending] = useState(false);

  const toggle = async () => {
    if (isPending) return;

    const next = !inWatchlist;
    setIsPending(true);
    setWatchlistStatus(tmdbId, mediaType, next);

    try {
      if (next) {
        await watchlistService.addItem({
          tmdbId,
          mediaType,
          title,
          posterPath,
        });
      } else {
        await watchlistService.removeItem(mediaType, tmdbId);
      }
    } catch (err) {
      setWatchlistStatus(tmdbId, mediaType, !next);
      notifications.show({
        color: "red",
        message: getErrorMessage(
          err,
          next
            ? "Couldn't add to watchlist."
            : "Couldn't remove from watchlist.",
        ),
      });
    } finally {
      setIsPending(false);
    }
  };

  return { inWatchlist, isPending, toggle };
}
