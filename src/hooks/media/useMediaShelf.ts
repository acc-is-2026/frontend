import { useAsyncData } from "@/hooks/useAsyncData";
import { normalizeTmdbItem, type NormalizedMedia } from "@/utils/media.util";
import type { TmdbMediaItem } from "@/types/tmdb.type";

const NO_ITEMS: NormalizedMedia[] = [];

export function useMediaShelf(
  key: string,
  fetcher: () => Promise<{ results: TmdbMediaItem[] }>,
  defaultMediaType: "MOVIE" | "TV" = "MOVIE",
) {
  const { data, isLoading } = useAsyncData(key, async () => {
    const { results } = await fetcher();
    return (results || []).map((item) =>
      normalizeTmdbItem(item, defaultMediaType),
    );
  });

  return { items: data ?? NO_ITEMS, isLoading };
}
