import { useState } from "react";
import { notifications } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { usersService } from "@/services/users.service";
import { useAuthStore } from "@/store/useAuthStore";
import { normalizeEmail, normalizeName } from "@/utils/validators.util";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import type { UpdateProfileDTO } from "@/types/user.type";

export const useEditProfileForm = (onSuccess: () => void) => {
  const user = useAuthStore((state) => state.user);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const resetForm = () => {
    setFirstName(user?.firstName ?? "");
    setLastName(user?.lastName ?? "");
    setEmail(user?.email ?? "");
    setError("");
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const normalizedFirstName = normalizeName(firstName);
    const normalizedLastName = normalizeName(lastName);
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedFirstName || !normalizedLastName || !normalizedEmail) {
      setError("Please fill in all the required fields (*).");
      return;
    }

    if (normalizedFirstName.length < 2 || normalizedLastName.length < 2) {
      setError("Names must have at least 2 characters.");
      return;
    }

    if (normalizedFirstName.length > 50 || normalizedLastName.length > 50) {
      setError("Names must have at most 50 characters.");
      return;
    }

    if (!normalizedEmail.includes("@") || !normalizedEmail.includes(".")) {
      setError("Please use a valid email.");
      return;
    }

    const payload: UpdateProfileDTO = {};
    if (normalizedFirstName !== user?.firstName)
      payload.firstName = normalizedFirstName;
    if (normalizedLastName !== user?.lastName)
      payload.lastName = normalizedLastName;
    if (normalizedEmail !== user?.email) payload.email = normalizedEmail;

    if (Object.keys(payload).length === 0) {
      onSuccess();
      return;
    }

    setIsLoading(true);

    try {
      const updatedUser = await usersService.updateProfile(payload);
      useAuthStore.getState().setUser(updatedUser);

      notifications.show({
        title: "Success",
        message: "Profile updated",
        color: "green",
        icon: <IconCheck size={18} />,
        autoClose: 5000,
      });

      onSuccess();
    } catch (err) {
      console.error("Update profile error:", err);
      setError(getErrorMessage(err, "Could not update profile. Try again."));
    } finally {
      setIsLoading(false);
    }
  };

  return {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    email,
    setEmail,
    error,
    isLoading,
    resetForm,
    handleSubmit,
  };
};
