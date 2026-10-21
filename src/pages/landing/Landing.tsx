import {
  Box,
  Button,
  Container,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import {
  IconArrowRight,
  IconBookmark,
  IconChartBar,
  IconDeviceTv,
  IconPlayerPlay,
  IconStar,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { Link, Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStore";
import { Logo } from "@/components/ui/Logo";
import classes from "./Landing.module.css";

const PAGE_PX = { base: "md", sm: "xl", lg: "5%" };

const features = [
  {
    icon: IconDeviceTv,
    title: "Movies & TV shows",
    description:
      "Search any title and keep track of everything you've watched, down to the episode.",
  },
  {
    icon: IconBookmark,
    title: "Watchlist",
    description: "Save what you want to watch next.",
  },
  {
    icon: IconPlayerPlay,
    title: "Continue watching",
    description:
      "Pick up right where you left off. We remember your next episode.",
  },
  {
    icon: IconStar,
    title: "Ratings & stats",
    description: "See rating scores, plus your own watch stats.",
  },
];

const steps = [
  {
    title: "Create your account",
    description: "Sign up for free in a few seconds.",
  },
  {
    title: "Build your watchlist",
    description: "Find movies and shows and save them for later.",
  },
  {
    title: "Track what you watch",
    description:
      "Mark episodes and movies as you watch and follow your progress.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

const Landing = () => {
  const { isAuthenticated } = useAuthStore();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <Box>
      <Box component="header" className={classes.nav} px={PAGE_PX} py="sm">
        <Group justify="space-between" wrap="nowrap">
          <Logo />
          <Group gap="xs" wrap="nowrap">
            <Button
              component={Link}
              to="/login"
              variant="subtle"
              color="gray"
              radius="md"
            >
              Log in
            </Button>
            <Button
              component={Link}
              to="/register"
              radius="md"
              visibleFrom="xs"
            >
              Get started
            </Button>
          </Group>
        </Group>
      </Box>

      <Box component="section" className={classes.hero}>
        <Container size="md" px={PAGE_PX} className={classes.heroContent}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Stack align="center" gap="lg">
              <Title order={1} ta="center" className={classes.title}>
                Never lose track of{" "}
                <span className={classes.highlight}>what you're watching.</span>
              </Title>

              <Text c="dimmed" ta="center" size="lg" maw={560}>
                CineTrack helps you track movies and shows, build a watchlist
                and pick up exactly where you left off.
              </Text>

              <Group
                justify="center"
                gap="sm"
                mt="md"
                w="100%"
                style={{ flexWrap: "wrap" }}
              >
                <Button
                  component={Link}
                  to="/register"
                  size="md"
                  radius="md"
                  rightSection={<IconArrowRight size={18} />}
                >
                  Get started
                </Button>
                <Button
                  component={Link}
                  to="/login"
                  size="md"
                  radius="md"
                  variant="default"
                >
                  I already have an account
                </Button>
              </Group>
            </Stack>
          </motion.div>
        </Container>
      </Box>

      <Box component="section" className={classes.section}>
        <Container size="lg" px={PAGE_PX}>
          <motion.div {...fadeUp}>
            <Stack align="center" gap="xs" mb={48}>
              <Title order={2} ta="center">
                Everything you need to stay on top of your watchlist
              </Title>
            </Stack>
          </motion.div>

          <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg">
            {features.map(({ icon: Icon, title, description }, index) => (
              <motion.div
                key={title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: index * 0.08 }}
              >
                <Paper withBorder p="xl" className={classes.featureCard}>
                  <ThemeIcon size={48} mb="md">
                    <Icon size={24} />
                  </ThemeIcon>
                  <Title order={3} size="h5" mb={6}>
                    {title}
                  </Title>
                  <Text c="dimmed" size="sm">
                    {description}
                  </Text>
                </Paper>
              </motion.div>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <Box component="section" className={classes.section}>
        <Container size="lg" px={PAGE_PX}>
          <motion.div {...fadeUp}>
            <Stack align="center" gap="xs" mb={48}>
              <Title order={2} ta="center">
                How it works
              </Title>
            </Stack>
          </motion.div>

          <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: index * 0.1 }}
              >
                <Group align="flex-start" wrap="nowrap" gap="md">
                  <div className={classes.stepNumber}>{index + 1}</div>
                  <Stack gap={4}>
                    <Title order={3} size="h5">
                      {step.title}
                    </Title>
                    <Text c="dimmed" size="sm">
                      {step.description}
                    </Text>
                  </Stack>
                </Group>
              </motion.div>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <Box component="section" className={classes.section}>
        <Container size="md" px={PAGE_PX}>
          <motion.div {...fadeUp}>
            <Paper
              radius="lg"
              p={{ base: "xl", sm: 56 }}
              className={classes.cta}
            >
              <Stack align="center" gap="md">
                <ThemeIcon size={56}>
                  <IconChartBar size={28} />
                </ThemeIcon>
                <Title order={2} ta="center">
                  Ready to start tracking?
                </Title>
                <Text c="dimmed" ta="center" maw={440}>
                  Create a free account and bring all your movies and shows
                  together.
                </Text>
                <Button
                  component={Link}
                  to="/register"
                  size="sm"
                  radius="md"
                  mt="sm"
                  rightSection={<IconArrowRight size={18} />}
                >
                  Create free account
                </Button>
              </Stack>
            </Paper>
          </motion.div>
        </Container>
      </Box>

      <Box component="footer" className={classes.footer} px={PAGE_PX} py="xl">
        <Group justify="space-between" gap="md">
          <Text c="dimmed" size="sm">
            © {new Date().getFullYear()} · CineTrack
          </Text>
          <Group gap="lg">
            <Link to="/login" className={classes.footerLink}>
              Log in
            </Link>
            <Link to="/register" className={classes.footerLink}>
              Register
            </Link>
          </Group>
        </Group>
      </Box>
    </Box>
  );
};

export default Landing;
