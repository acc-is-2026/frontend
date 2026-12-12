import { useMemo } from "react";
import { tmdbService } from "@/services/tmdb.service";
import { useAsyncData } from "@/hooks/useAsyncData";
import { formatRuntime } from "@/utils/format.utils";
import type { ShowDetailsView } from "@/hooks/media/useShowDetails";
import type { ContinueWatchingItem } from "@/types/tracking.type";

export function useSeasonEpisodes(
  show: ShowDetailsView,
  season: number | null,
) {
  const { data, isLoading, error, retry } = useAsyncData(
    season === null ? null : `season-${show.id}-${season}`,
    () => tmdbService.getTvSeason(show.id, season as number),
  );

  const episodes = useMemo<ContinueWatchingItem[]>(
    () =>
      (data?.episodes ?? []).map((ep) => ({
        id: String(ep.id),
        tmdbId: show.id,
        mediaType: "TV",
        title: `${ep.episode_number}. ${ep.name}`,
        posterPath: show.posterPath,
        backdropPath: ep.still_path ?? show.backdropPath,
        stillPath: ep.still_path,
        season: ep.season_number,
        episode: ep.episode_number,
        runtime: ep.runtime ? formatRuntime(ep.runtime) : undefined,
      })),
    [data, show],
  );

  return { episodes, isLoading, error, retry };
}
