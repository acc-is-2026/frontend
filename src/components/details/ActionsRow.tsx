import { Box, Button, Tooltip } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { AnimatePresence, motion, type MotionProps } from "framer-motion";
import {
  IconBookmark,
  IconBookmarkFilled,
  IconCheck,
  IconPlayerPlayFilled,
  IconPlaylistX,
  IconProgress,
  IconRepeat,
  IconX,
} from "@tabler/icons-react";
import type { TrackActionPending } from "@/hooks/media/useActionRunner";
import UntrackModal, { type TrackableKind } from "./UntrackModal";
import classes from "./Details.module.css";
import TrackAllModal from "./TrackAllModal";

export interface WatchTrackingActions {
  title: string;
  mediaType: TrackableKind;
  isCompleted: boolean;
  removeCount: number;
  pending: TrackActionPending;
  markCount?: number;
  onMarkWatched: () => void | Promise<boolean>;
  onWatchAgain?: () => void;
  onUntrack: () => Promise<boolean>;
  isDropped?: boolean;
  onToggleDrop?: () => void;
}

interface ActionsRowProps {
  inWatchlist?: boolean;
  watchlistPending?: boolean;
  onToggleWatchlist?: () => void;
  onPlayTrailer?: () => void;
  watchTracking?: WatchTrackingActions;
}

const actionMotion: MotionProps = {
  layout: true,
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 },
  transition: {
    layout: { type: "spring", stiffness: 400, damping: 32 },
    opacity: { duration: 0.15 },
    scale: { duration: 0.15 },
  },
};

const ActionsRow = ({
  inWatchlist = false,
  watchlistPending = false,
  onToggleWatchlist,
  onPlayTrailer,
  watchTracking: tracking,
}: ActionsRowProps) => {
  const [untrackOpened, untrackModal] = useDisclosure(false);
  const [trackAllOpened, trackAllModal] = useDisclosure(false);

  const trackPending = tracking?.pending ?? null;
  const rowBusy = watchlistPending || trackPending !== null;

  const handleMarkWatchedClick = () => {
    if (!tracking) return;
    if (tracking.mediaType === "TV") trackAllModal.open();
    else tracking.onMarkWatched();
  };

  const handleTrackAll = async () => {
    if (tracking && (await tracking.onMarkWatched())) trackAllModal.close();
  };

  const handleUntrack = async () => {
    if (tracking && (await tracking.onUntrack())) untrackModal.close();
  };

  return (
    <Box className={classes.row} mt={4}>
      <AnimatePresence initial={false} mode="popLayout">
        {tracking &&
          (tracking.isCompleted ? (
            <motion.div key="untrack" {...actionMotion}>
              <Tooltip label="Remove from watched" withArrow>
                <Button
                  radius="md"
                  variant="outline"
                  color="primary.6"
                  aria-label="Remove from watched"
                  disabled={rowBusy}
                  onClick={untrackModal.open}
                >
                  <IconX size={18} />
                </Button>
              </Tooltip>
            </motion.div>
          ) : (
            <motion.div key="mark-watched" {...actionMotion}>
              <Tooltip
                label={
                  tracking.mediaType === "TV"
                    ? "Mark all episodes as watched"
                    : "Mark as watched"
                }
                withArrow
              >
                <Button
                  radius="md"
                  color="primary.6"
                  aria-label="Mark as watched"
                  loading={trackPending === "track"}
                  disabled={rowBusy && trackPending !== "track"}
                  onClick={handleMarkWatchedClick}
                >
                  <IconCheck size={18} />
                </Button>
              </Tooltip>
            </motion.div>
          ))}

        {tracking?.isCompleted && tracking.onWatchAgain && (
          <motion.div key="watch-again" {...actionMotion}>
            <Tooltip label="Watch again" withArrow>
              <Button
                radius="md"
                variant="default"
                aria-label="Watch again"
                loading={trackPending === "track"}
                disabled={rowBusy && trackPending !== "track"}
                onClick={tracking.onWatchAgain}
              >
                <IconRepeat size={18} />
              </Button>
            </Tooltip>
          </motion.div>
        )}

        {tracking?.onToggleDrop && (
          <motion.div key="drop" {...actionMotion}>
            <Tooltip
              label={tracking.isDropped ? "Resume watching" : "Drop show"}
              withArrow
            >
              <Button
                radius="md"
                variant="default"
                aria-label={
                  tracking.isDropped ? "Resume watching" : "Drop show"
                }
                loading={trackPending === "drop"}
                disabled={rowBusy && trackPending !== "drop"}
                onClick={tracking.onToggleDrop}
              >
                {tracking.isDropped ? (
                  <IconProgress size={18} />
                ) : (
                  <IconPlaylistX size={18} />
                )}
              </Button>
            </Tooltip>
          </motion.div>
        )}

        {onToggleWatchlist && (
          <motion.div key="watchlist" {...actionMotion}>
            <Tooltip
              label={inWatchlist ? "Remove from watchlist" : "Add to watchlist"}
              withArrow
            >
              <Button
                radius="md"
                variant="default"
                aria-label={
                  inWatchlist ? "Remove from watchlist" : "Add to watchlist"
                }
                loading={watchlistPending}
                disabled={rowBusy && !watchlistPending}
                onClick={onToggleWatchlist}
              >
                <AnimatePresence initial={false} mode="wait">
                  <motion.span
                    key={inWatchlist ? "filled" : "empty"}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.12 }}
                    style={{ display: "flex" }}
                  >
                    {inWatchlist ? (
                      <IconBookmarkFilled
                        size={16}
                        color="var(--mantine-color-yellow-5)"
                      />
                    ) : (
                      <IconBookmark size={16} />
                    )}
                  </motion.span>
                </AnimatePresence>
              </Button>
            </Tooltip>
          </motion.div>
        )}

        {onPlayTrailer && (
          <motion.div key="trailer" {...actionMotion}>
            <Tooltip label="Play trailer" withArrow>
              <Button
                radius="md"
                variant="default"
                aria-label="Play trailer"
                disabled={rowBusy}
                onClick={onPlayTrailer}
              >
                <IconPlayerPlayFilled size={16} />
              </Button>
            </Tooltip>
          </motion.div>
        )}
      </AnimatePresence>

      {tracking && (
        <UntrackModal
          opened={untrackOpened}
          onClose={untrackModal.close}
          onConfirm={handleUntrack}
          loading={trackPending === "untrack"}
          title={tracking.title}
          mediaType={tracking.mediaType}
          count={tracking.removeCount}
        />
      )}

      {tracking?.mediaType === "TV" && (
        <TrackAllModal
          opened={trackAllOpened}
          onClose={trackAllModal.close}
          onConfirm={handleTrackAll}
          loading={trackPending === "track"}
          title={tracking.title}
          count={tracking.markCount ?? 0}
        />
      )}
    </Box>
  );
};

export default ActionsRow;
