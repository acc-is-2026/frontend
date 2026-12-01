import { useMemo } from "react";
import { tmdbService } from "@/services/tmdb.service";
import { useAsyncData } from "@/hooks/useAsyncData";
import { formatRuntime } from "@/utils/format.utils";
import {
  getUsCertification,
  normalizeTmdbItem,
  type NormalizedMedia,
} from "@/utils/media.util";
import type {
  TmdbCollectionSummary,
  TmdbMovieFullDetails,
} from "@/types/tmdb.type";
import type { DetailsCastMember, DetailsVideo } from "@/types/details.type";
import { mapMovieCast, pickVideos } from "@/utils/details.utils";

export interface MovieDetailsView {
  id: number;
  title: string;
  tagline?: string;
  overview: string;
  posterPath: string | null;
  backdropPath: string | null;
  year?: string;
  runtime?: string;
  certification?: string;
  status: string;
  genres: string[];
  directors: string[];
  imdbId: string | null;
  tmdbRating: number;
  tmdbVotes: number;
  trailer: DetailsVideo | null;
  extras: DetailsVideo[];
  cast: DetailsCastMember[];
  related: NormalizedMedia[];
  collection: TmdbCollectionSummary | null;
}

const mapMovie = (movie: TmdbMovieFullDetails): MovieDetailsView => {
  const { trailer, extras } = pickVideos(movie.videos.results);

  return {
    id: movie.id,
    title: movie.title,
    tagline: movie.tagline || undefined,
    overview: movie.overview,
    posterPath: movie.poster_path,
    backdropPath: movie.backdrop_path,
    year: movie.release_date?.slice(0, 4),
    runtime: movie.runtime ? formatRuntime(movie.runtime) : undefined,
    certification: getUsCertification(movie.release_dates),
    status: movie.status,
    genres: movie.genres.map((g) => g.name),
    directors: [
      ...new Set(
        movie.credits.crew
          .filter((c) => c.job === "Director")
          .map((c) => c.name),
      ),
    ],
    imdbId: movie.imdb_id,
    tmdbRating: movie.vote_average,
    tmdbVotes: movie.vote_count,
    trailer,
    extras,
    cast: mapMovieCast(movie.credits.cast),
    related: movie.recommendations.results.map((item) =>
      normalizeTmdbItem(item, "MOVIE"),
    ),
    collection: movie.belongs_to_collection,
  };
};

export function useMovieDetails(id: number) {
  const isValidId = Number.isInteger(id) && id > 0;

  const { data, isLoading, error, retry } = useAsyncData(
    isValidId ? `movie-${id}` : null,
    () => tmdbService.getMovieFullDetails(id),
  );

  const movie = useMemo(() => (data ? mapMovie(data) : null), [data]);

  return {
    movie,
    isLoading,
    error: isValidId ? error : "Invalid movie id.",
    retry,
  };
}
