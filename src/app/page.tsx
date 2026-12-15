import { Container, Text, Title } from "@mantine/core";
import { Suspense } from "react";
import { ResultsSkeleton } from "@/components/ResultsSkeleton";
import { SearchPage } from "@/components/SearchPage";

export default function Home() {
  return (
    <Container size="md" py="xl" component="main">
      <Title order={1}>EntrepriseFinder</Title>
      <Text c="dimmed" mb="xl">
        Recherchez une entreprise française et consultez ses informations légales.
      </Text>
      <Suspense fallback={<ResultsSkeleton />}>
        <SearchPage />
      </Suspense>
    </Container>
  );
}
