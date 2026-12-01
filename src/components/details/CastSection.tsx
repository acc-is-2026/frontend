import { Box, Image, Text } from "@mantine/core";
import { IconUser } from "@tabler/icons-react";
import { MediaSection } from "@/components/media/MediaSection";
import { getTmdbImageUrl } from "@/utils/media.util";
import type { DetailsCastMember } from "@/types/details.type";
import classes from "./Details.module.css";
import { pluralize } from "@/utils/format.utils";

interface CastSectionProps {
  cast: DetailsCastMember[];
}

const CastSection = ({ cast }: CastSectionProps) => {
  if (cast.length === 0) return null;

  return (
    <MediaSection title="Cast">
      {cast.map((member) => {
        const photoUrl = getTmdbImageUrl(member.profilePath, "w185");

        return (
          <Box key={member.id} className={classes.castCard}>
            <Box className={classes.castPhoto}>
              {photoUrl ? (
                <Image
                  src={photoUrl}
                  alt={member.name}
                  w="100%"
                  h="100%"
                  fit="cover"
                  loading="lazy"
                />
              ) : (
                <IconUser size={40} stroke={1.5} />
              )}
            </Box>
            <Text
              size="sm"
              fw={600}
              c="white"
              lineClamp={1}
              mt={8}
              title={member.name}
            >
              {member.name}
            </Text>
            <Text size="xs" c="dimmed" lineClamp={2}>
              {member.character}
            </Text>
            {member.episodeCount !== undefined && (
              <Text size="xs" c="dimmed">
                {pluralize(member.episodeCount, "episode")}
              </Text>
            )}
          </Box>
        );
      })}
    </MediaSection>
  );
};

export default CastSection;
