import { useState } from "react";
import { Select } from "@mantine/core";
import { ContinueWatchingCard } from "@/components/media/ContinueWatchingCard";
import { MediaShelf } from "@/components/media/MediaShelf";
import { useSeasonEpisodes } from "@/hooks/media/useSeasonEpisodes";
import type { ShowDetailsView } from "@/hooks/media/useShowDetails";
import type { ContinueWatchingItem } from "@/types/tracking.type";
import { pluralize } from "@/utils/format.utils";
import { getEpisodeHref } from "@/utils/media.util";
import { useTrackingStore } from "@/store/useTrackingStore";
import type { ShowSeasonOption } from "@/hooks/media/useShowDetails";
import { episodeKey } from "@/hooks/media/useShowTracking";

const seasonLabel = (n: number) => (n === 0 ? "Specials" : `Season ${n}`);

const pickDefaultSeason = (
  seasons: ShowSeasonOption[],
  last: { season: number | null; episode: number | null } | null | undefined,
): number | null => {
  const first = seasons[0]?.number ?? null;
  if (last?.season == null) return first;

  const current = seasons.find((s) => s.number === last.season);
  if (!current) return first;

  if (last.episode != null && last.episode >= current.episodeCount) {
    const next = seasons.find((s) => s.number > current.number);
    if (next) return next.number;
  }

  return current.number;
};

interface SeasonEpisodesSectionProps {
  show: ShowDetailsView;
  watchedKeys: Set<string>;
  fixedSeason?: number;
  title?: string;
  activeEpisode?: number;
}

const SeasonEpisodesSection = ({
  show,
  watchedKeys,
  fixedSeason,
  title = "Episodes",
  activeEpisode,
}: SeasonEpisodesSectionProps) => {
  const lastWatched = useTrackingStore(
    (state) => state.trackedItems[`TV-${show.id}`]?.lastWatched,
  );
  const [pickedSeason, setPickedSeason] = useState<number | null>(null);

  const season =
    fixedSeason ??
    pickedSeason ??
    pickDefaultSeason(show.seasonList, lastWatched);
  const { episodes, isLoading } = useSeasonEpisodes(show, season);

  const focusEpisode =
    activeEpisode ??
    (lastWatched?.season === season && lastWatched.episode != null
      ? lastWatched.episode + 1
      : undefined);

  const focusId = episodes.find((e) => e.episode === focusEpisode)?.id;

  if (season === null) return null;

  const current = show.seasonList.find((s) => s.number === season);

  const renderEpisode = (item: ContinueWatchingItem) => (
    <ContinueWatchingCard
      item={item}
      to={getEpisodeHref(item)}
      watched={watchedKeys.has(episodeKey(item.season!, item.episode!))}
    />
  );

  return (
    <MediaShelf
      key={season}
      scrollToId={focusId}
      title={title}
      subtitle={
        current
          ? `${seasonLabel(season)} · ${pluralize(current.episodeCount, "episode")}`
          : undefined
      }
      variant="landscape"
      isLoading={isLoading}
      items={episodes}
      renderItem={renderEpisode}
      action={
        fixedSeason === undefined &&
        show.seasonList.length > 1 && (
          <Select
            size="xs"
            w={140}
            allowDeselect={false}
            checkIconPosition="right"
            value={String(season)}
            onChange={(value) =>
              value !== null && setPickedSeason(Number(value))
            }
            data={show.seasonList.map((s) => ({
              value: String(s.number),
              label: seasonLabel(s.number),
            }))}
          />
        )
      }
    />
  );
};

export default SeasonEpisodesSection;
