import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { notifications } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { usersService } from "@/services/users.service";
import { useAuthStore } from "@/store/useAuthStore";
import { getErrorMessage } from "@/utils/getErrorMessage.util";

export const useDeleteAccount = () => {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const resetState = () => setError("");

  const handleDelete = async () => {
    setError("");
    setIsLoading(true);

    try {
      await usersService.deleteProfile();
      useAuthStore.getState().clearSession();

      notifications.show({
        title: "Account deleted",
        message: "Your account has been deleted.",
        color: "green",
        icon: <IconCheck size={18} />,
        autoClose: 5000,
      });

      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Delete account error:", err);
      setError(getErrorMessage(err, "Could not delete account. Try again."));
    } finally {
      setIsLoading(false);
    }
  };

  return { error, isLoading, resetState, handleDelete };
};
