import { Group, Text } from "@mantine/core";
import { Link } from "react-router-dom";

interface LogoProps {
  to?: string;
}

export const Logo = ({ to = "/welcome" }: LogoProps) => (
  <Link to={to} style={{ textDecoration: "none" }}>
    <Group gap={10} wrap="nowrap">
      <Text fw={800} size="lg" c="white" style={{ letterSpacing: "-0.02em" }}>
        Cine
        <Text span inherit c="primary.6">
          Track
        </Text>
      </Text>
    </Group>
  </Link>
);
