import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Anchor, Container, Group } from "@mantine/core";
import ActionsRow from "@/components/details/ActionsRow";
import CastSection from "@/components/details/CastSection";
import DetailsHero from "@/components/details/DetailsHero";
import DetailsSkeleton from "@/components/details/DetailsSkeleton";
import Overview from "@/components/details/Overview";
import RatingsRow from "@/components/details/RatingsRow";
import SeasonEpisodesSection from "@/components/details/SeasonEpisodesSection";
import TrackingStatusBadge from "@/components/details/TrackingStatusBadge";
import TrailerModal from "@/components/details/TrailerModal";
import VideosSection from "@/components/details/VideosSection";
import { MediaShelf } from "@/components/media/MediaShelf";
import BackButton from "@/components/ui/BackButton";
import ErrorAlert from "@/components/ui/ErrorAlert";
import { useEpisodeActions } from "@/hooks/media/useEpisodeActions";
import { useEpisodeDetails } from "@/hooks/media/useEpisodeDetails";
import { useExternalRatings } from "@/hooks/media/useExternalRatings";
import { episodeKey, useShowTracking } from "@/hooks/media/useShowTracking";
import type { DetailsVideo } from "@/types/details.type";
import { formatWatchedDate } from "@/utils/format.utils";

interface EpisodeDetailsContentProps {
  showId: number;
  season: number;
  episodeNumber: number;
}

const EpisodeDetailsContent = ({
  showId,
  season,
  episodeNumber,
}: EpisodeDetailsContentProps) => {
  const { show, episode, isLoading, error, retry } = useEpisodeDetails(
    showId,
    season,
    episodeNumber,
  );
  const { ratings, isLoading: ratingsLoading } = useExternalRatings(
    episode?.imdbId,
  );
  const tracking = useShowTracking(showId);

  const actions = useEpisodeActions({
    tmdbId: showId,
    title: show?.title,
    posterPath: show?.posterPath,
    season,
    episode: episodeNumber,
    airedEpisodes: show?.airedEpisodes ?? [],
    watchedKeys: tracking.watchedKeys,
    onUntracked: tracking.refresh,
  });

  const [activeVideo, setActiveVideo] = useState<DetailsVideo | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (isLoading) return <DetailsSkeleton variant="still" />;

  if (error || !show || !episode) {
    return (
      <ErrorAlert
        title="Couldn't load this episode"
        message={error ?? "Episode not found."}
        onRetry={retry}
      />
    );
  }

  const { trailer } = show;
  const episodeCode = `S${season} · E${episodeNumber}`;
  const seasonName = season === 0 ? "Specials" : `Season ${season}`;
  const isWatched = tracking.watchedKeys.has(episodeKey(season, episodeNumber));
  const episodeWatches = tracking.watchHistory.filter(
    (h) => h.seasonNumber === season && h.episodeNumber === episodeNumber,
  );
  const watchCount = episodeWatches.length;
  const lastWatchedAt = episodeWatches[0]?.watchedAt ?? null;

  return (
    <>
      <DetailsHero
        imageVariant="still"
        title={episode.title}
        posterPath={episode.stillPath ?? show.backdropPath}
        backdropPath={show.backdropPath}
        eyebrow={
          <Anchor
            component={Link}
            to={`/tv/${showId}`}
            size="sm"
            fw={600}
            c="primary.4"
          >
            {show.title}
          </Anchor>
        }
        credit={{ label: "Directed by", names: episode.directors }}
        meta={[
          episodeCode,
          episode.airDate,
          episode.runtime,
          show.certification,
        ]}
        genres={show.genres}
        posterFooter={
          <TrackingStatusBadge
            status={isWatched ? "COMPLETED" : null}
            inWatchlist={false}
            completedLabel={
              watchCount > 1 ? `Watched ${watchCount}×` : "Watched"
            }
            caption={
              isWatched && lastWatchedAt
                ? `Last watched ${formatWatchedDate(lastWatchedAt)}`
                : null
            }
          />
        }
      >
        <RatingsRow ratings={ratings} isLoading={ratingsLoading} />
        <ActionsRow
          onPlayTrailer={trailer ? () => setActiveVideo(trailer) : undefined}
          watchTracking={
            episode.isAired
              ? {
                  title: `${show.title} · ${episodeCode}`,
                  mediaType: "EPISODE",
                  isCompleted: isWatched,
                  removeCount: watchCount,
                  pending: actions.pending,
                  onMarkWatched: actions.markWatched,
                  onWatchAgain: actions.watchAgain,
                  onUntrack: actions.untrack,
                }
              : undefined
          }
        />
      </DetailsHero>

      {episode.overview && <Overview text={episode.overview} />}

      <CastSection cast={episode.cast} />

      <SeasonEpisodesSection
        show={show}
        watchedKeys={tracking.watchedKeys}
        fixedSeason={season}
        activeEpisode={episodeNumber}
        title={`More from ${seasonName}`}
      />

      <VideosSection videos={show.extras} onSelect={setActiveVideo} />

      <MediaShelf
        title="Related shows"
        subtitle="If you liked this one, you might also enjoy these"
        items={show.related}
        isLoading={false}
      />

      <TrailerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
};

const EpisodeDetails = () => {
  const { id, season, episode } = useParams();

  return (
    <Container>
      <Group mb="md">
        <BackButton size="sm" />
      </Group>

      <EpisodeDetailsContent
        key={`${id}-${season}-${episode}`}
        showId={Number(id)}
        season={Number(season)}
        episodeNumber={Number(episode)}
      />
    </Container>
  );
};

export default EpisodeDetails;
