import { Box, Image, Text, UnstyledButton } from "@mantine/core";
import { IconPlayerPlayFilled } from "@tabler/icons-react";
import { MediaSection } from "@/components/media/MediaSection";
import type { DetailsVideo } from "@/types/details.type";
import classes from "./Details.module.css";

interface VideosSectionProps {
  videos: DetailsVideo[];
  onSelect: (video: DetailsVideo) => void;
}

const VideosSection = ({ videos, onSelect }: VideosSectionProps) => {
  if (videos.length === 0) return null;

  return (
    <MediaSection title="Extras" subtitle="Trailers, teasers and clips">
      {videos.map((video) => (
        <UnstyledButton
          key={video.key}
          className={classes.videoCard}
          onClick={() => onSelect(video)}
        >
          <Box className={classes.videoThumb}>
            <Image
              src={`https://img.youtube.com/vi/${video.key}/hqdefault.jpg`}
              alt={video.name}
              w="100%"
              h="100%"
              fit="cover"
              loading="lazy"
            />
            <Box className={classes.playIcon}>
              <IconPlayerPlayFilled size={36} />
            </Box>
          </Box>
          <Box>
            <Text size="sm" fw={600} c="white" lineClamp={1} title={video.name}>
              {video.name}
            </Text>
            <Text size="xs" c="dimmed">
              {video.type}
            </Text>
          </Box>
        </UnstyledButton>
      ))}
    </MediaSection>
  );
};

export default VideosSection;
