import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Group } from "@mantine/core";
import ActionsRow from "@/components/details/ActionsRow";
import CastSection from "@/components/details/CastSection";
import CollectionBanner from "@/components/details/CollectionBanner";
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
import { useMovieActions } from "@/hooks/media/useMovieActions";
import { useMovieDetails } from "@/hooks/media/useMovieDetails";
import { useMovieTracking } from "@/hooks/media/useMovieTracking";
import { useWatchlistToggle } from "@/hooks/media/useWatchlistToggle";
import type { DetailsVideo } from "@/types/details.type";
import { formatWatchedDate } from "@/utils/format.utils";

const MovieDetailsContent = ({ movieId }: { movieId: number }) => {
  const { movie, isLoading, error, retry } = useMovieDetails(movieId);
  const { ratings, isLoading: ratingsLoading } = useExternalRatings(
    movie?.imdbId,
  );
  const tracking = useMovieTracking(movieId);
  const actions = useMovieActions({
    tmdbId: movieId,
    title: movie?.title,
    posterPath: movie?.posterPath,
  });
  const watchlist = useWatchlistToggle({
    tmdbId: movieId,
    mediaType: "MOVIE",
    title: movie?.title,
    posterPath: movie?.posterPath,
  });

  const [activeVideo, setActiveVideo] = useState<DetailsVideo | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (isLoading) return <DetailsSkeleton />;

  if (error || !movie) {
    return (
      <ErrorAlert
        title="Couldn't load this movie"
        message={error ?? "Movie not found."}
        onRetry={retry}
      />
    );
  }

  const { trailer } = movie;
  const isCompleted = tracking.status === "COMPLETED";

  return (
    <>
      <DetailsHero
        title={movie.title}
        posterPath={movie.posterPath}
        backdropPath={movie.backdropPath}
        credit={{ label: "Directed by", names: movie.directors }}
        meta={[movie.year, movie.runtime, movie.certification]}
        status={movie.status}
        genres={movie.genres}
        posterFooter={
          <TrackingStatusBadge
            status={tracking.status}
            inWatchlist={watchlist.inWatchlist}
            completedLabel={
              tracking.watchCount > 1
                ? `Watched ${tracking.watchCount}×`
                : "Watched"
            }
            caption={
              isCompleted && tracking.lastWatchedAt
                ? `Last watched ${formatWatchedDate(tracking.lastWatchedAt)}`
                : null
            }
          />
        }
      >
        <RatingsRow ratings={ratings} isLoading={ratingsLoading} />
        <ActionsRow
          inWatchlist={watchlist.inWatchlist}
          watchlistPending={watchlist.isPending}
          onToggleWatchlist={watchlist.toggle}
          onPlayTrailer={trailer ? () => setActiveVideo(trailer) : undefined}
          watchTracking={{
            title: movie.title,
            mediaType: "MOVIE",
            isCompleted,
            removeCount: tracking.watchCount,
            pending: actions.pending,
            onMarkWatched: actions.markWatched,
            onWatchAgain:
              tracking.watchCount >= 1 ? actions.watchAgain : undefined,
            onUntrack: actions.untrack,
          }}
        />
      </DetailsHero>

      {movie.overview && <Overview text={movie.overview} />}

      <CastSection cast={movie.cast} />

      <VideosSection videos={movie.extras} onSelect={setActiveVideo} />

      {movie.collection && <CollectionBanner collection={movie.collection} />}

      <MediaShelf
        title="Related movies"
        subtitle="If you liked this one, you might also enjoy these"
        items={movie.related}
        isLoading={false}
      />

      <TrailerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
};

const MovieDetails = () => {
  const { id } = useParams();

  return (
    <Container>
      <Group mb="md">
        <BackButton size="sm" />
      </Group>

      <MovieDetailsContent key={id} movieId={Number(id)} />
    </Container>
  );
};

export default MovieDetails;
