import { omdbService } from "@/services/omdb.service";
import { useAsyncData } from "@/hooks/useAsyncData";
import type { OmdbResponse } from "@/types/omdb.type";

export interface ExternalRatings {
  imdb?: { rating: string; votes?: string };
  rottenTomatoes?: string;
  metacritic?: string;
}

const isAvailable = (value?: string): value is string =>
  !!value && value !== "N/A";

const mapRatings = (data: OmdbResponse | null): ExternalRatings => {
  if (!data) return {};

  const fromList = (source: string) =>
    data.Ratings?.find((r) => r.Source === source)?.Value;

  const rottenTomatoes = fromList("Rotten Tomatoes");
  const metacritic = fromList("Metacritic")?.split("/")[0] ?? data.Metascore;

  return {
    imdb: isAvailable(data.imdbRating)
      ? {
          rating: data.imdbRating,
          votes: isAvailable(data.imdbVotes) ? data.imdbVotes : undefined,
        }
      : undefined,
    rottenTomatoes: isAvailable(rottenTomatoes) ? rottenTomatoes : undefined,
    metacritic: isAvailable(metacritic) ? metacritic : undefined,
  };
};

export function useExternalRatings(imdbId?: string | null) {
  const { data, isLoading } = useAsyncData(
    imdbId ? `omdb-${imdbId}` : null,
    () => omdbService.getByImdbId(imdbId ?? ""),
  );

  return { ratings: mapRatings(data), isLoading };
}
