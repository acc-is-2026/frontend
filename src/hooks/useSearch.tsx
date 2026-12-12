import { useAsyncData } from "@/hooks/useAsyncData";
import { tmdbService } from "@/services/tmdb.service";
import { type MediaTypeFilter } from "@/store/useFilterStore";
import type { TmdbMediaItem } from "@/types/tmdb.type";
import { useSearchParams } from "react-router-dom";

const NO_RESULTS: TmdbMediaItem[] = [];

const useSearch = (mediaType: MediaTypeFilter) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const handleSearch = (newQuery: string) => {
    setSearchParams(
      (prev) => {
        if (newQuery) {
          prev.set("q", newQuery);
        } else {
          prev.delete("q");
        }
        return prev;
      },
      { replace: true },
    );
  };

  const { data, isLoading, error, retry } = useAsyncData(
    `search-${mediaType}-${query}`,
    () => {
      const tmdbSearchType =
        mediaType === "ALL"
          ? "multi"
          : (mediaType.toLowerCase() as "movie" | "tv");

      return tmdbService.search(query, tmdbSearchType, 1);
    },
  );

  return {
    query,
    results: data?.results ?? NO_RESULTS,
    isLoading,
    error,
    handleSearch,
    refetch: retry,
  };
};

export default useSearch;
