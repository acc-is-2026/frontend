import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Group } from "@mantine/core";
import ActionsRow from "@/components/details/ActionsRow";
import CastSection from "@/components/details/CastSection";
import DetailsHero from "@/components/details/DetailsHero";
import DetailsSkeleton from "@/components/details/DetailsSkeleton";
import Overview from "@/components/details/Overview";
import RatingsRow from "@/components/details/RatingsRow";
import TrackingStatusBadge from "@/components/details/TrackingStatusBadge";
import TrailerModal from "@/components/details/TrailerModal";
import VideosSection from "@/components/details/VideosSection";
import { MediaShelf } from "@/components/media/MediaShelf";
import BackButton from "@/components/ui/BackButton";
import ErrorAlert from "@/components/ui/ErrorAlert";
import { useExternalRatings } from "@/hooks/media/useExternalRatings";
import { useShowDetails } from "@/hooks/media/useShowDetails";
import { useShowTracking } from "@/hooks/media/useShowTracking";
import { useWatchlistToggle } from "@/hooks/media/useWatchlistToggle";
import type { DetailsVideo } from "@/types/details.type";
import { useShowActions } from "@/hooks/media/useShowActions";
import SeasonEpisodesSection from "@/components/details/SeasonEpisodesSection";

const ShowDetailsContent = ({ showId }: { showId: number }) => {
  const { show, isLoading, error, retry } = useShowDetails(showId);
  const { ratings, isLoading: ratingsLoading } = useExternalRatings(
    show?.imdbId,
  );
  const tracking = useShowTracking(showId);
  const watchlist = useWatchlistToggle({
    tmdbId: showId,
    mediaType: "TV",
    title: show?.title,
    posterPath: show?.posterPath,
  });

  const actions = useShowActions({
    tmdbId: showId,
    title: show?.title,
    posterPath: show?.posterPath,
    episodes: show?.airedEpisodes ?? [],
    watchedKeys: tracking.watchedKeys,
  });

  const [activeVideo, setActiveVideo] = useState<DetailsVideo | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (isLoading) return <DetailsSkeleton />;

  if (error || !show) {
    return (
      <ErrorAlert
        title="Couldn't load this show"
        message={error ?? "Show not found."}
        onRetry={retry}
      />
    );
  }

  const { trailer } = show;
  const airedCount = show.airedEpisodes.length;
  const progress =
    tracking.status && tracking.watchedEpisodes !== null && airedCount
      ? `${tracking.watchedEpisodes} / ${airedCount} episodes watched`
      : null;

  return (
    <>
      <DetailsHero
        title={show.title}
        posterPath={show.posterPath}
        backdropPath={show.backdropPath}
        credit={{ label: "Created by", names: show.creators }}
        meta={[show.years, show.seasons, show.episodes, show.certification]}
        status={show.status}
        genres={show.genres}
        posterFooter={
          <TrackingStatusBadge
            status={tracking.status}
            inWatchlist={watchlist.inWatchlist}
            caption={progress}
          />
        }
      >
        <RatingsRow ratings={ratings} isLoading={ratingsLoading} />
        <ActionsRow
          inWatchlist={watchlist.inWatchlist}
          watchlistPending={watchlist.isPending}
          onToggleWatchlist={watchlist.toggle}
          onPlayTrailer={trailer ? () => setActiveVideo(trailer) : undefined}
          watchTracking={
            airedCount > 0
              ? {
                  title: show.title,
                  mediaType: "TV",
                  isCompleted: tracking.status === "COMPLETED",
                  removeCount: tracking.watchedEpisodes ?? 0,
                  pending: actions.pending,
                  onMarkWatched: actions.markWatched,
                  onUntrack: actions.untrack,
                  isDropped: tracking.status === "DROPPED",
                  markCount: airedCount - (tracking.watchedEpisodes ?? 0),
                  onToggleDrop:
                    tracking.status !== null ? actions.toggleDrop : undefined,
                }
              : undefined
          }
        />
      </DetailsHero>

      {show.overview && <Overview text={show.overview} />}

      <CastSection cast={show.cast} />

      <SeasonEpisodesSection show={show} watchedKeys={tracking.watchedKeys} />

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

const ShowDetails = () => {
  const { id } = useParams();

  return (
    <Container>
      <Group mb="md">
        <BackButton size="sm" />
      </Group>

      <ShowDetailsContent key={id} showId={Number(id)} />
    </Container>
  );
};

export default ShowDetails;
