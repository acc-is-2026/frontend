import { AppShell } from "@mantine/core";
import AnimatedOutlet from "./AnimatedOutlet";
import { Logo } from "@/components/ui/Logo";
import classes from "./AuthLayout.module.css";

const AuthLayout = () => (
  <AppShell header={{ height: 60 }} padding="lg">
    <div className={classes.background} aria-hidden />

    <AppShell.Header
      bg="rgba(17, 17, 17, 0.7)"
      px={{ base: "md", sm: "xl", lg: "5%" }}
      style={{
        display: "flex",
        alignItems: "center",
        borderBottom: "1px solid var(--mantine-color-dark-8)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <Logo />
    </AppShell.Header>

    <AppShell.Main className={classes.main}>
      <AnimatedOutlet />
    </AppShell.Main>
  </AppShell>
);

export default AuthLayout;
