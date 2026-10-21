import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { Center, Loader } from "@mantine/core";
import router from "./routes/router";
import { useAppSync } from "./hooks/useAppSync";
import { useUserSync } from "./hooks/useUserSync";
import { useAuthStore } from "./store/useAuthStore";
import { authService } from "./services/auth.service";

function App() {
  const isInitializing = useAuthStore((state) => state.isInitializing);

  useAppSync();
  useUserSync();

  useEffect(() => {
    void authService.bootstrap();
  }, []);

  if (isInitializing) {
    return (
      <Center h="100dvh">
        <Loader />
      </Center>
    );
  }

  return <RouterProvider router={router} />;
}

export default App;
