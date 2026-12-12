import { useEffect, useEffectEvent } from "react";
import {
  Alert,
  Button,
  Flex,
  Group,
  Modal,
  Stack,
  TextInput,
} from "@mantine/core";
import { IconAlertCircle, IconIdBadge2, IconMail } from "@tabler/icons-react";
import { useEditProfileForm } from "@/hooks/profile/useEditProfileForm";

interface EditProfileModalProps {
  opened: boolean;
  onClose: () => void;
}

const EditProfileModal = ({ opened, onClose }: EditProfileModalProps) => {
  const {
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
  } = useEditProfileForm(onClose);

  const handleOpen = useEffectEvent(resetForm);

  useEffect(() => {
    if (opened) handleOpen();
  }, [opened]);

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Edit profile"
      centered
      radius="lg"
      closeOnClickOutside={!isLoading}
      closeOnEscape={!isLoading}
    >
      <form onSubmit={handleSubmit}>
        <Stack gap="md">
          <Flex mt="sm" gap="md" wrap="wrap">
            <TextInput
              label="First name"
              autoCapitalize="words"
              style={{ flex: "1 1 140px" }}
              leftSection={<IconIdBadge2 size={18} />}
              withAsterisk
              value={firstName}
              onChange={(e) => setFirstName(e.currentTarget.value)}
            />
            <TextInput
              label="Last name"
              autoCapitalize="words"
              style={{ flex: "1 1 140px" }}
              leftSection={<IconIdBadge2 size={18} />}
              withAsterisk
              value={lastName}
              onChange={(e) => setLastName(e.currentTarget.value)}
            />
          </Flex>

          <TextInput
            label="Email"
            type="email"
            leftSection={<IconMail size={18} />}
            withAsterisk
            value={email}
            onChange={(e) => setEmail(e.currentTarget.value)}
          />

          {error && (
            <Alert
              variant="light"
              color="red"
              radius="md"
              icon={<IconAlertCircle size={18} />}
            >
              {error}
            </Alert>
          )}

          <Group justify="flex-end" mt="sm">
            <Button variant="default" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" loading={isLoading}>
              Save
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
};

export default EditProfileModal;
