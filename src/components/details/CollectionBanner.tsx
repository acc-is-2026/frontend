import { Box, Group, Text, Title, UnstyledButton } from "@mantine/core";
import { IconChevronRight } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { getTmdbImageUrl } from "@/utils/media.util";
import type { TmdbCollectionSummary } from "@/types/tmdb.type";
import classes from "./Details.module.css";

interface CollectionBannerProps {
  collection: TmdbCollectionSummary;
}

const CollectionBanner = ({ collection }: CollectionBannerProps) => {
  const backdropUrl = getTmdbImageUrl(collection.backdrop_path, "w1280");

  return (
    <Box component="section" mb={40}>
      <UnstyledButton
        component={Link}
        to={`/collection/${collection.id}`}
        className={classes.collectionBanner}
        style={{
          backgroundImage: backdropUrl ? `url(${backdropUrl})` : undefined,
        }}
      >
        <Box className={classes.collectionOverlay}>
          <Text
            size="xs"
            fw={700}
            tt="uppercase"
            c="primary.4"
            style={{ letterSpacing: "0.08em" }}
          >
            Part of a collection
          </Text>
          <Title order={3}>{collection.name}</Title>
          <Group gap={4} c="gray.3">
            <Text size="sm">View all movies</Text>
            <IconChevronRight size={16} />
          </Group>
        </Box>
      </UnstyledButton>
    </Box>
  );
};

export default CollectionBanner;
