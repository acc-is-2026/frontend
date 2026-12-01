import { Alert, Button, Group, Modal, Stack, Text } from "@mantine/core";
import { IconChecks, IconInfoCircle } from "@tabler/icons-react";
import HoldToConfirmButton from "@/components/ui/HoldToConfirmButton";
import { pluralize } from "@/utils/format.utils";

interface TrackAllModalProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading: boolean;
  title: string;
  count: number;
}

const TrackAllModal = ({
  opened,
  onClose,
  onConfirm,
  loading,
  title,
  count,
}: TrackAllModalProps) => (
  <Modal
    opened={opened}
    onClose={onClose}
    title="Track all episodes"
    centered
    radius="lg"
    closeOnClickOutside={!loading}
    closeOnEscape={!loading}
  >
    <Stack gap="md">
      <Alert
        mt="sm"
        variant="light"
        color="primary"
        radius="md"
        icon={<IconInfoCircle size={20} />}
        title="Mark the whole show as watched"
      >
        <Text size="sm">
          {count > 0 ? (
            <>
              <Text span c="primary.4" fw={600}>
                {pluralize(count, "episode")}
              </Text>{" "}
              will be added to your watch history.
            </>
          ) : (
            <>Every aired episode will be added to your watch history.</>
          )}
        </Text>
      </Alert>

      <Text size="sm">
        Are you sure you want to track all episodes of{" "}
        <Text span fw={600} c="white">
          {title}
        </Text>{" "}
        as watched?
      </Text>

      <Group justify="flex-end" mt="sm">
        <Button variant="default" onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <HoldToConfirmButton
          color="primary"
          leftSection={<IconChecks size={16} />}
          onConfirm={onConfirm}
          loading={loading}
        >
          Hold to track
        </HoldToConfirmButton>
      </Group>
    </Stack>
  </Modal>
);

export default TrackAllModal;
