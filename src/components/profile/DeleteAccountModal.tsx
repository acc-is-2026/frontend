import { useEffect, useEffectEvent } from "react";
import { Alert, Button, Group, Modal, Stack, Text } from "@mantine/core";
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconTrash,
} from "@tabler/icons-react";
import { useDeleteAccount } from "@/hooks/profile/useDeleteAccount";
import HoldToConfirmButton from "../ui/HoldToConfirmButton";

interface DeleteAccountModalProps {
  opened: boolean;
  onClose: () => void;
}

const DeleteAccountModal = ({ opened, onClose }: DeleteAccountModalProps) => {
  const { error, isLoading, resetState, handleDelete } = useDeleteAccount();
  const handleOpen = useEffectEvent(resetState);

  useEffect(() => {
    if (opened) handleOpen();
  }, [opened]);

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Delete account"
      centered
      radius="lg"
      closeOnClickOutside={!isLoading}
      closeOnEscape={!isLoading}
    >
      <Stack gap="md">
        <Alert
          mt="sm"
          variant="light"
          color="red"
          radius="md"
          icon={<IconAlertTriangle size={20} />}
          title="This action cannot be undone"
        >
          <Text size="sm">
            All your data (watchlist, history, tracking) will be{" "}
            <Text span c="red" fw={600}>
              permanently removed
            </Text>
            .
          </Text>
        </Alert>

        <Text size="sm">Are you sure you want to delete your account?</Text>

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
          <HoldToConfirmButton
            color="red"
            leftSection={<IconTrash size={16} />}
            onConfirm={handleDelete}
            loading={isLoading}
          >
            Hold to delete
          </HoldToConfirmButton>
        </Group>
      </Stack>
    </Modal>
  );
};

export default DeleteAccountModal;
