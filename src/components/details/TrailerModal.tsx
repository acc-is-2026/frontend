import { AspectRatio, Modal } from "@mantine/core";
import type { DetailsVideo } from "@/types/details.type";

interface TrailerModalProps {
  video: DetailsVideo | null;
  onClose: () => void;
}

const TrailerModal = ({ video, onClose }: TrailerModalProps) => (
  <Modal
    opened={!!video}
    onClose={onClose}
    size="xl"
    centered
    padding={0}
    radius="md"
    withCloseButton={false}
    overlayProps={{ backgroundOpacity: 0.8, blur: 4 }}
  >
    {video && (
      <AspectRatio ratio={16 / 9}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.key}?autoplay=1&rel=0`}
          title={video.name}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          style={{ border: 0, display: "block", width: "100%", height: "100%" }}
        />
      </AspectRatio>
    )}
  </Modal>
);

export default TrailerModal;
