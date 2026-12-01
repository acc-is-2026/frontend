import { Fragment, type ReactNode } from "react";
import { Badge, Box, Image, Text, Title } from "@mantine/core";
import {
  getTmdbImageUrl,
  POSTER_PLACEHOLDER,
  STILL_PLACEHOLDER,
} from "@/utils/media.util";
import classes from "./Details.module.css";

interface DetailsHeroProps {
  title: string;
  tagline?: string;
  posterPath: string | null;
  backdropPath: string | null;
  credit?: { label: string; names: string[] };
  meta: (string | undefined)[];
  status?: string;
  genres: string[];
  posterFooter?: ReactNode;
  children?: ReactNode;
  imageVariant?: "poster" | "still";
  eyebrow?: ReactNode;
}

const DetailsHero = ({
  title,
  posterPath,
  backdropPath,
  credit,
  meta,
  status,
  genres,
  posterFooter,
  imageVariant = "poster",
  eyebrow,
  children,
}: DetailsHeroProps) => {
  const isStill = imageVariant === "still";
  const posterUrl =
    getTmdbImageUrl(posterPath, isStill ? "w780" : "w500") ??
    (isStill ? STILL_PLACEHOLDER : POSTER_PLACEHOLDER);

  const backdropUrl = getTmdbImageUrl(backdropPath, "w1280");
  const metaItems = meta.filter((item): item is string => !!item);

  return (
    <Box component="section" className={classes.hero}>
      {backdropUrl && (
        <Box
          className={classes.backdrop}
          style={{ backgroundImage: `url(${backdropUrl})` }}
        />
      )}

      <Box className={classes.content}>
        <Box
          className={
            isStill
              ? `${classes.posterColumn} ${classes.posterColumnWide}`
              : classes.posterColumn
          }
        >
          <Box
            className={
              isStill ? `${classes.poster} ${classes.still}` : classes.poster
            }
          >
            <Image src={posterUrl} alt={title} w="100%" h="100%" fit="cover" />
          </Box>
          {posterFooter}
        </Box>

        <Box className={classes.info}>
          <Box>
            {eyebrow && <Box mb={4}>{eyebrow}</Box>}
            <Title order={1} size={27} fw={800} lh={1.15}>
              {title}
            </Title>
          </Box>

          {credit && credit.names.length > 0 && (
            <Text size="sm" c="gray.4">
              {credit.label}{" "}
              <Text span fw={600} c="white">
                {credit.names.join(", ")}
              </Text>
            </Text>
          )}

          <Box className={classes.row}>
            {metaItems.map((item, index) => (
              <Fragment key={index}>
                {index > 0 && (
                  <Text span c="dimmed">
                    •
                  </Text>
                )}
                <Text span size="sm" c="gray.3">
                  {item}
                </Text>
              </Fragment>
            ))}
            {status && (
              <Badge variant="outline" color="gray" size="sm" radius="sm">
                {status}
              </Badge>
            )}
          </Box>

          {genres.length > 0 && (
            <Box className={classes.row}>
              {genres.map((genre) => (
                <Badge
                  key={genre}
                  variant="light"
                  color="primary"
                  radius="xl"
                  tt="none"
                >
                  {genre}
                </Badge>
              ))}
            </Box>
          )}

          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default DetailsHero;
