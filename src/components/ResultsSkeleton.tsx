import { Paper, Skeleton, Stack } from "@mantine/core";

export function ResultsSkeleton() {
  return (
    <Stack role="status" aria-label="Chargement des résultats">
      {Array.from({ length: 4 }, (_, index) => (
        <Paper key={index} withBorder radius="lg" p="lg">
          <Skeleton height={18} width="40%" />
          <Skeleton height={12} width="60%" mt="md" />
          <Skeleton height={12} width="50%" mt="xs" />
        </Paper>
      ))}
    </Stack>
  );
}
