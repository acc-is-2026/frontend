import { Box, Skeleton, Text } from "@mantine/core";
import type { ExternalRatings } from "@/hooks/media/useExternalRatings";
import imdbLogo from "@/assets/ratings/imdb.svg";
import rottenTomatoesLogo from "@/assets/ratings/rotten-tomatoes.svg";
import rottenTomatoesRottenLogo from "@/assets/ratings/rotten-tomatoes-rotten.svg";
import metacriticLogo from "@/assets/ratings/metacritic.svg";
import classes from "./Details.module.css";

interface RatingsRowProps {
  ratings: ExternalRatings;
  isLoading: boolean;
}

const compactNumber = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const formatVotes = (votes: string | number) =>
  compactNumber.format(
    typeof votes === "number" ? votes : Number(votes.replace(/,/g, "")),
  );

const isRotten = (score: string) => parseInt(score, 10) < 60;

interface RatingChipProps {
  logo: string;
  alt: string;
  wide?: boolean;
  value: string;
  hint?: string;
}

const RatingChip = ({ logo, alt, wide, value, hint }: RatingChipProps) => (
  <Box className={classes.ratingChip} title={alt}>
    <img
      src={logo}
      alt={alt}
      className={wide ? classes.ratingLogoWide : classes.ratingLogo}
    />
    <Text span fw={700} c="white" fz={12}>
      {value}
    </Text>
    {hint && (
      <Text span fz={10} c="dimmed">
        {hint}
      </Text>
    )}
  </Box>
);

const RatingsRow = ({ ratings, isLoading }: RatingsRowProps) => {
  const { imdb, rottenTomatoes, metacritic } = ratings;

  return (
    <Box className={classes.row}>
      {imdb && (
        <RatingChip
          logo={imdbLogo}
          alt="IMDb"
          wide
          value={imdb.rating}
          hint={imdb.votes ? formatVotes(imdb.votes) : undefined}
        />
      )}

      {rottenTomatoes && (
        <RatingChip
          logo={
            isRotten(rottenTomatoes)
              ? rottenTomatoesRottenLogo
              : rottenTomatoesLogo
          }
          alt={`Rotten Tomatoes (${isRotten(rottenTomatoes) ? "Rotten" : "Fresh"})`}
          value={rottenTomatoes}
        />
      )}

      {metacritic && (
        <RatingChip logo={metacriticLogo} alt="Metacritic" value={metacritic} />
      )}

      {isLoading && (
        <>
          <Skeleton h={24} w={80} radius={6} />
          <Skeleton h={24} w={64} radius={6} />
        </>
      )}
    </Box>
  );
};

export default RatingsRow;
