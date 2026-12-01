import { Box, Spoiler, Text, Title } from "@mantine/core";

interface OverviewProps {
  text: string;
}

const Overview = ({ text }: OverviewProps) => (
  <Box component="section" mb={40}>
    <Title order={3} size="xl" fw={700} mb="sm">
      Overview
    </Title>
    <Spoiler
      maxHeight={91}
      showLabel="Show more"
      hideLabel="Show less"
      styles={{
        control: {
          color: "var(--mantine-color-primary-6)",
          fontSize: 14,
          fontWeight: 600,
        },
      }}
    >
      <Text c="gray.4" size="sm" lh={1.3}>
        {text}
      </Text>
    </Spoiler>
  </Box>
);

export default Overview;
