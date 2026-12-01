import { useParams } from "react-router-dom";
import {
  Center,
  Container,
  Flex,
  Group,
  Loader,
  Text,
  Title,
} from "@mantine/core";
import BackButton from "@/components/ui/BackButton";
import ErrorAlert from "@/components/ui/ErrorAlert";
import DetailedMediaCard from "@/components/media/DetailedMediaCard";
import { useCollection } from "@/hooks/media/useCollection";

const CollectionDetails = () => {
  const { id } = useParams();
  const { collection, isLoading, error, retry } = useCollection(Number(id));

  return (
    <Container size="xl" px={0} pb={40}>
      <Group gap="xs" mb="lg" wrap="nowrap">
        <BackButton size="sm" />

        <Title size="xl" ml="sm" lineClamp={3}>
          {collection?.name ?? "Collection"}
          <Text size="xs" c="dimmed" mt={3} mb="lg">
            {collection?.parts.length} movies
          </Text>
        </Title>
      </Group>

      {isLoading && (
        <Center h={200}>
          <Loader color="primary.6" type="dots" />
        </Center>
      )}

      {error && (
        <ErrorAlert
          title="Couldn't load the collection"
          message={error}
          onRetry={retry}
        />
      )}

      {collection && (
        <>
          {collection.overview && (
            <Text c="gray.4" size="sm" lh={1.7} maw={800} mb="xs">
              {collection.overview}
            </Text>
          )}

          <Flex
            mt="xl"
            justify={{ base: "center", xs: "flex-start" }}
            wrap="wrap"
            gap={16}
          >
            {collection.parts.map((media) => (
              <DetailedMediaCard
                key={media.id}
                media={media}
                showTypeIcon={false}
              />
            ))}
          </Flex>
        </>
      )}
    </Container>
  );
};

export default CollectionDetails;
