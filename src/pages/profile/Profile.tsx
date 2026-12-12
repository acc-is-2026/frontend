import { Box, Container, Stack, Title } from "@mantine/core";
import StatsOverview from "@/components/profile/StatsOverview";
import ProfileHeader from "./ProfileHeader";
import type { HistoryItem } from "@/types/tracking.type";
import { ContinueWatchingCard } from "@/components/media/ContinueWatchingCard";
import { MediaShelf } from "@/components/media/MediaShelf";
import useWatchHistory from "@/hooks/useWatchHistory";
import { getEpisodeHref } from "@/utils/media.util";

const Profile = () => {
  const { items: historyItems, isLoading: loadingHistory } =
    useWatchHistory("ALL");

  const renderHistory = (item: HistoryItem) => (
    <ContinueWatchingCard
      item={item}
      watchedAt={item.watchedAt}
      to={getEpisodeHref(item)}
    />
  );

  return (
    <Container size="xl" px={0} pt={20} pb={40}>
      <Stack
        gap="xl"
        mt={{ base: "xl", sm: "lg" }}
        px={{ base: "md", sm: "xl", lg: "5%" }}
      >
        <ProfileHeader />

        <Box>
          <Title order={3} size="md" mb="sm">
            Your stats
          </Title>
          <StatsOverview />
        </Box>
      </Stack>

      <Box mt="xl">
        <MediaShelf
          title="History"
          subtitle="Your watch history"
          href="/list?source=history&mediaType=ALL"
          items={historyItems}
          isLoading={loadingHistory}
          variant="landscape"
          renderItem={renderHistory}
          showTypeIcon
        />
      </Box>
    </Container>
  );
};

export default Profile;
