import { Badge, Stack, Text } from "@mantine/core";
import { AnimatePresence, motion } from "framer-motion";
import {
  IconBookmarkFilled,
  IconCircleCheckFilled,
  IconPlaylistX,
  IconProgress,
} from "@tabler/icons-react";
import type { TrackedItem } from "@/types/tracking.type";

interface TrackingStatusBadgeProps {
  status: TrackedItem["status"] | null;
  inWatchlist: boolean;
  completedLabel?: string;
  caption?: string | null;
}

const TrackingStatusBadge = ({
  status,
  inWatchlist,
  completedLabel = "Watched",
  caption,
}: TrackingStatusBadgeProps) => {
  const badge =
    status === "COMPLETED"
      ? {
          color: "green",
          icon: <IconCircleCheckFilled size={14} />,
          label: completedLabel,
        }
      : status === "WATCHING"
        ? {
            color: "yellow",
            icon: <IconProgress size={14} />,
            label: "Watching",
          }
        : status === "DROPPED"
          ? {
              color: "red",
              icon: <IconPlaylistX size={14} />,
              label: "Dropped",
            }
          : inWatchlist
            ? {
                color: "yellow",
                icon: <IconBookmarkFilled size={14} />,
                label: "In watchlist",
              }
            : null;

  return (
    <AnimatePresence initial={false} mode="wait">
      {badge && (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.15 }}
          style={{ width: "100%" }}
        >
          <Stack gap={4} align="center">
            <Badge
              fullWidth
              size="lg"
              radius="md"
              variant="light"
              color={badge.color}
              leftSection={badge.icon}
            >
              {badge.label}
            </Badge>

            {caption && (
              <Text size="xs" c="dimmed">
                {caption}
              </Text>
            )}
          </Stack>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TrackingStatusBadge;
