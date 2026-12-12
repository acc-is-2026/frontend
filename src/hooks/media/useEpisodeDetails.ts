import { useMemo } from "react";
import { tmdbService } from "@/services/tmdb.service";
import { useAsyncData } from "@/hooks/useAsyncData";
import { useShowDetails } from "@/hooks/media/useShowDetails";
import { formatRuntime } from "@/utils/format.utils";
import { mapEpisodeCast } from "@/utils/details.utils";
import type { TmdbEpisodeFullDetails } from "@/types/tmdb.type";
import type { DetailsCastMember } from "@/types/details.type";
import { getTodayLocal } from "@/utils/nextEpisode.util";

export interface EpisodeDetailsView {
  title: string;
  overview: string;
  stillPath: string | null;
  airDate?: string;
  runtime?: string;
  isAired: boolean;
  directors: string[];
  cast: DetailsCastMember[];
  imdbId: string | null;
}

const formatAirDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

const mapEpisode = (ep: TmdbEpisodeFullDetails): EpisodeDetailsView => ({
  title: ep.name,
  overview: ep.overview,
  stillPath: ep.still_path,
  airDate: ep.air_date ? formatAirDate(ep.air_date) : undefined,
  runtime: ep.runtime ? formatRuntime(ep.runtime) : undefined,
  isAired: !!ep.air_date && ep.air_date <= getTodayLocal(),
  directors: [
    ...new Set(
      ep.credits.crew.filter((c) => c.job === "Director").map((c) => c.name),
    ),
  ],
  cast: mapEpisodeCast(ep.credits.cast, ep.credits.guest_stars),
  imdbId: ep.external_ids.imdb_id,
});

export function useEpisodeDetails(
  showId: number,
  season: number,
  episode: number,
) {
  const isValid =
    Number.isInteger(showId) &&
    showId > 0 &&
    Number.isInteger(season) &&
    season >= 0 &&
    Number.isInteger(episode) &&
    episode > 0;

  const showQuery = useShowDetails(showId);

  const { data, isLoading, error, retry } = useAsyncData(
    isValid ? `episode-${showId}-${season}-${episode}` : null,
    () => tmdbService.getTvEpisodeFullDetails(showId, season, episode),
  );

  const episodeView = useMemo(() => (data ? mapEpisode(data) : null), [data]);

  return {
    show: showQuery.show,
    episode: episodeView,
    isLoading: showQuery.isLoading || isLoading,
    error: isValid ? (showQuery.error ?? error) : "Invalid episode.",
    retry: () => {
      showQuery.retry();
      retry();
    },
  };
}
