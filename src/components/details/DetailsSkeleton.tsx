import { Box, Skeleton } from "@mantine/core";
import classes from "./Details.module.css";

const DetailsSkeleton = ({
  variant = "poster",
}: {
  variant?: "poster" | "still";
}) => {
  const isStill = variant === "still";

  return (
    <Box component="section" className={classes.hero}>
      <Box className={classes.content}>
        <Box
          className={
            isStill
              ? `${classes.posterColumn} ${classes.posterColumnWide}`
              : classes.posterColumn
          }
        >
          <Skeleton
            className={
              isStill ? `${classes.poster} ${classes.still}` : classes.poster
            }
            radius={12}
          />
        </Box>

        <Box className={classes.info}>
          <Skeleton h={31} w="65%" maw={420} radius="sm" />
          <Skeleton h={14} w="45%" maw={260} radius="sm" />

          <Box className={classes.row}>
            <Skeleton h={14} w={36} radius="sm" />
            <Skeleton h={14} w={52} radius="sm" />
            <Skeleton h={14} w={40} radius="sm" />
            <Skeleton h={18} w={64} radius="sm" />
          </Box>

          <Box className={classes.row}>
            <Skeleton h={20} w={64} radius="xl" />
            <Skeleton h={20} w={80} radius="xl" />
            <Skeleton h={20} w={56} radius="xl" />
          </Box>

          <Box className={classes.row}>
            <Skeleton h={30} w={100} radius={8} />
            <Skeleton h={30} w={80} radius={8} />
          </Box>

          <Box className={classes.row} mt={4}>
            <Skeleton h={36} w={54} radius="md" />
            <Skeleton h={36} w={54} radius="md" />
            <Skeleton h={36} w={54} radius="md" />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default DetailsSkeleton;
