import { useCallback } from "react";
import { Box, Container, Group, Title } from "@mantine/core";
import { Header } from "@/components/layout/Header";
import { MediaFilterTabs } from "@/components/layout/MediaFilterTabs";
import MediaListPage from "@/components/media/MediaListPage";
import { useFilterStore } from "@/store/useFilterStore";
import { watchlistService } from "@/services/watchlist.service";
import BackButton from "@/components/ui/BackButton";
import DetailedMediaListCard from "@/components/media/DetailedMediaListCard";
import { useWatchlistStore } from "@/store/useWatchlistStore";
import type { NormalizedMedia } from "@/utils/media.util";
import { notifications } from "@mantine/notifications";
import { getErrorMessage } from "@/utils/getErrorMessage.util";

const Watchlist = () => {
  const { mediaType } = useFilterStore();

  const setWatchlistStatus = useWatchlistStore((s) => s.setWatchlistStatus);

  const fetchPage = useCallback(
    (page: number) => watchlistService.getWatchlist(mediaType, page, 20),
    [mediaType],
  );

  const handleRemove = async (media: NormalizedMedia, remove: () => void) => {
    try {
      await watchlistService.removeItem(media.mediaType, media.id);
      setWatchlistStatus(media.id, media.mediaType, false);
      remove();
    } catch (err) {
      notifications.show({
        color: "red",
        message: getErrorMessage(err, "Couldn't remove from watchlist."),
      });
    }
  };

  return (
    <Container size="xl" px={0} pt={85} pb={40}>
      <Header>
        <Group gap="xs" mb="sm">
          <BackButton />
          <Title size="xl">Watchlist</Title>
        </Group>

        <MediaFilterTabs />
      </Header>

      <Box mt={{ base: "xl", sm: "lg" }}>
        <MediaListPage
          fetchPage={fetchPage}
          renderItem={(media, remove) => (
            <DetailedMediaListCard
              media={media}
              showTypeIcon={mediaType === "ALL"}
              onRemove={() => handleRemove(media, remove)}
            />
          )}
        />
      </Box>
    </Container>
  );
};

export default Watchlist;
