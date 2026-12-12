import { useMemo } from "react";
import { tmdbService } from "@/services/tmdb.service";
import { useAsyncData } from "@/hooks/useAsyncData";
import { formatYearRange, pluralize } from "@/utils/format.utils";
import {
  getUsTvRating,
  normalizeTmdbItem,
  type NormalizedMedia,
} from "@/utils/media.util";
import type { TmdbTvFullDetails } from "@/types/tmdb.type";
import type { DetailsCastMember, DetailsVideo } from "@/types/details.type";
import { mapTvCast, pickRelated, pickVideos } from "@/utils/details.utils";
import { getAiredEpisodes, type EpisodeRef } from "@/utils/nextEpisode.util";

export interface ShowSeasonOption {
  number: number;
  episodeCount: number;
}

export interface ShowDetailsView {
  id: number;
  title: string;
  overview: string;
  posterPath: string | null;
  backdropPath: string | null;
  years?: string;
  seasons?: string;
  episodes?: string;
  airedEpisodes: EpisodeRef[];
  certification?: string;
  status: string;
  genres: string[];
  creators: string[];
  imdbId: string | null;
  trailer: DetailsVideo | null;
  extras: DetailsVideo[];
  cast: DetailsCastMember[];
  seasonList: ShowSeasonOption[];
  related: NormalizedMedia[];
}

const mapShow = (tv: TmdbTvFullDetails): ShowDetailsView => {
  const { trailer, extras } = pickVideos(tv.videos.results);

  return {
    id: tv.id,
    title: tv.name,
    overview: tv.overview,
    posterPath: tv.poster_path,
    backdropPath: tv.backdrop_path,
    years: formatYearRange(
      tv.first_air_date,
      tv.last_air_date,
      tv.in_production,
    ),
    seasons: tv.number_of_seasons
      ? pluralize(tv.number_of_seasons, "season")
      : undefined,
    episodes: tv.number_of_episodes
      ? pluralize(tv.number_of_episodes, "episode")
      : undefined,
    airedEpisodes: getAiredEpisodes(tv),
    certification: getUsTvRating(tv.content_ratings),
    status: tv.status,
    genres: tv.genres.map((g) => g.name),
    creators: tv.created_by.map((c) => c.name),
    imdbId: tv.external_ids.imdb_id,
    trailer,
    extras,
    cast: mapTvCast(tv.aggregate_credits.cast),
    seasonList: tv.seasons
      .filter((s) => s.episode_count > 0)
      .map((s) => ({ number: s.season_number, episodeCount: s.episode_count }))
      .sort((a, b) => (a.number || Infinity) - (b.number || Infinity)),

    related: pickRelated(
      {
        id: tv.id,
        genreIds: tv.genres.map((g) => g.id),
        originalLanguage: tv.original_language,
      },
      tv.recommendations.results,
      tv.similar.results,
    ).map((item) => normalizeTmdbItem(item, "TV")),
  };
};

export function useShowDetails(id: number) {
  const isValidId = Number.isInteger(id) && id > 0;

  const { data, isLoading, error, retry } = useAsyncData(
    isValidId ? `show-${id}` : null,
    () => tmdbService.getTvFullDetails(id),
  );

  const show = useMemo(() => (data ? mapShow(data) : null), [data]);

  return {
    show,
    isLoading,
    error: isValidId ? error : "Invalid show id.",
    retry,
  };
}
