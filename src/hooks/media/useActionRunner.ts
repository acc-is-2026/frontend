import { useState } from "react";
import { notifications } from "@mantine/notifications";
import { getErrorMessage } from "@/utils/getErrorMessage.util";

export type TrackActionPending = "track" | "untrack" | "drop" | null;

export function useActionRunner() {
  const [pending, setPending] = useState<TrackActionPending>(null);

  const run = async (
    action: Exclude<TrackActionPending, null>,
    task: () => Promise<void>,
    errorMessage: string,
  ): Promise<boolean> => {
    if (pending) return false;

    setPending(action);
    try {
      await task();
      return true;
    } catch (err) {
      notifications.show({
        color: "red",
        message: getErrorMessage(err, errorMessage),
      });
      return false;
    } finally {
      setPending(null);
    }
  };

  return { pending, run };
}
