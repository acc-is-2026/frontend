import { Alert, Button, Group, Modal, Stack, Text } from "@mantine/core";
import { IconAlertTriangle, IconTrash } from "@tabler/icons-react";
import HoldToConfirmButton from "@/components/ui/HoldToConfirmButton";
import { pluralize } from "@/utils/format.utils";

export type TrackableKind = "MOVIE" | "TV" | "EPISODE";

interface UntrackModalProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading: boolean;
  title: string;
  mediaType: TrackableKind;
  count: number;
}

const KIND_LABEL: Record<TrackableKind, string> = {
  MOVIE: "movies",
  TV: "shows",
  EPISODE: "episodes",
};

const Highlight = ({ children }: { children: React.ReactNode }) => (
  <Text span c="red" fw={600}>
    {children}
  </Text>
);

const Warning = ({
  mediaType,
  count,
}: Pick<UntrackModalProps, "mediaType" | "count">) => {
  if (mediaType === "EPISODE") {
    return count > 1 ? (
      <>
        All <Highlight>{count} watches</Highlight> of this episode will be
        permanently removed from your history.
      </>
    ) : (
      <>
        This episode's watch will be <Highlight>permanently removed</Highlight>{" "}
        from your history.
      </>
    );
  }

  if (mediaType === "TV") {
    return count > 0 ? (
      <>
        All <Highlight>{pluralize(count, "watched episode")}</Highlight> of this
        show will be permanently removed from your history.
      </>
    ) : (
      <>
        This show will be <Highlight>permanently removed</Highlight> from your
        history.
      </>
    );
  }

  return count > 1 ? (
    <>
      All <Highlight>{count} watches</Highlight> of this movie will be
      permanently removed from your history.
    </>
  ) : (
    <>
      This movie's watch will be <Highlight>permanently removed</Highlight> from
      your history.
    </>
  );
};

const UntrackModal = ({
  opened,
  onClose,
  onConfirm,
  loading,
  title,
  mediaType,
  count,
}: UntrackModalProps) => (
  <Modal
    opened={opened}
    onClose={onClose}
    title="Remove from watched"
    centered
    radius="lg"
    closeOnClickOutside={!loading}
    closeOnEscape={!loading}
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
          <Warning mediaType={mediaType} count={count} />
        </Text>
      </Alert>

      <Text size="sm">
        Are you sure you want to remove{" "}
        <Text span fw={600} c="white">
          {title}
        </Text>{" "}
        from your watched {KIND_LABEL[mediaType]}?
      </Text>

      <Group justify="flex-end" mt="sm">
        <Button variant="default" onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <HoldToConfirmButton
          color="red"
          leftSection={<IconTrash size={16} />}
          onConfirm={onConfirm}
          loading={loading}
        >
          Hold to remove
        </HoldToConfirmButton>
      </Group>
    </Stack>
  </Modal>
);

export default UntrackModal;
