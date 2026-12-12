import { Box, Group, Paper, SimpleGrid, Skeleton, Text } from "@mantine/core";
import {
  IconDeviceTv,
  IconMovie,
  IconPlayerPlay,
  type Icon,
} from "@tabler/icons-react";
import useUserStats from "@/hooks/useUserStats";
import ErrorAlert from "@/components/ui/ErrorAlert";
import type { StatusCounts } from "@/types/tracking.type";
import classes from "./StatsOverview.module.css";

interface StatCardProps {
  icon: Icon;
  label: string;
  value: number;
  breakdown?: StatusCounts;
}

const StatCard = ({
  icon: StatIcon,
  label,
  value,
  breakdown,
}: StatCardProps) => (
  <Paper className={classes.card} radius="md" p="md">
    <Group gap="sm" wrap="nowrap">
      <Box className={classes.iconWrapper}>
        <StatIcon size={22} stroke={2} />
      </Box>
      <Box>
        <Text size="xl" fw={700} lh={1.1}>
          {value}
        </Text>
        <Text size="sm" c="dimmed">
          {label}
        </Text>
      </Box>
    </Group>

    {breakdown && (
      <Group gap="md" mt="sm" className={classes.breakdown}>
        <Text size="xs" c="dimmed">
          Watching <b>{breakdown.watching}</b>
        </Text>
        <Text size="xs" c="dimmed">
          Completed <b>{breakdown.completed}</b>
        </Text>
        <Text size="xs" c="dimmed">
          Dropped <b>{breakdown.dropped}</b>
        </Text>
      </Group>
    )}
  </Paper>
);

const StatsOverview = () => {
  const { stats, isLoading, error, refetch } = useUserStats();

  if (error) {
    return <ErrorAlert message={error} onRetry={refetch} />;
  }

  if (isLoading || !stats) {
    return (
      <SimpleGrid cols={{ base: 1, xs: 3 }} spacing="md">
        {Array.from({ length: 3 }).map((_, index) => (
          <Paper key={index} className={classes.card} radius="md" p="md">
            <Group gap="sm" wrap="nowrap">
              <Skeleton h={44} w={44} radius={10} style={{ flexShrink: 0 }} />
              <Box style={{ flex: 1 }}>
                <Skeleton h={22} w={48} radius="sm" mb={6} />
                <Skeleton h={14} w="60%" maw={140} radius="sm" />
              </Box>
            </Group>
          </Paper>
        ))}
      </SimpleGrid>
    );
  }

  return (
    <SimpleGrid cols={{ base: 1, xs: 3 }} spacing="md">
      <StatCard
        icon={IconMovie}
        label="Movies watched"
        value={stats.movies.completed}
      />
      <StatCard
        icon={IconDeviceTv}
        label="TV shows"
        value={stats.shows.total}
        breakdown={stats.shows}
      />
      <StatCard
        icon={IconPlayerPlay}
        label="Episodes watched"
        value={stats.episodesWatched}
      />
    </SimpleGrid>
  );
};

export default StatsOverview;
