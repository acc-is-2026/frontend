import { useMemo } from "react";
import { tmdbService } from "@/services/tmdb.service";
import { useAsyncData } from "@/hooks/useAsyncData";
import { normalizeTmdbItem, type NormalizedMedia } from "@/utils/media.util";
import type { TmdbMediaItem } from "@/types/tmdb.type";

export interface CollectionView {
  id: number;
  name: string;
  overview: string;
  backdropPath: string | null;
  parts: NormalizedMedia[];
}

const byReleaseDate = (a: TmdbMediaItem, b: TmdbMediaItem) =>
  (a.release_date || "9999").localeCompare(b.release_date || "9999");

export function useCollection(id: number) {
  const isValidId = Number.isInteger(id) && id > 0;

  const { data, isLoading, error, retry } = useAsyncData(
    isValidId ? `collection-${id}` : null,
    () => tmdbService.getCollection(id),
  );

  const collection = useMemo<CollectionView | null>(
    () =>
      data
        ? {
            id: data.id,
            name: data.name,
            overview: data.overview,
            backdropPath: data.backdrop_path,
            parts: [...data.parts]
              .sort(byReleaseDate)
              .map((p) => normalizeTmdbItem(p, "MOVIE")),
          }
        : null,
    [data],
  );

  return {
    collection,
    isLoading,
    error: isValidId ? error : "Invalid collection id.",
    retry,
  };
}
