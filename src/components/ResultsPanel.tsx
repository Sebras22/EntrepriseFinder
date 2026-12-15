import { Alert, Group, Pagination, Paper, Stack, Text } from "@mantine/core";
import type { SearchState } from "@/hooks/useEntrepriseSearch";
import { EntrepriseCard } from "./EntrepriseCard";
import { ResultsSkeleton } from "./ResultsSkeleton";

interface ResultsPanelProps {
  state: SearchState;
  onPageChange: (page: number) => void;
}

function Message({ children }: { children: string }) {
  return (
    <Paper withBorder radius="lg" p="xl">
      <Text ta="center" c="dimmed" size="sm">
        {children}
      </Text>
    </Paper>
  );
}

export function ResultsPanel({ state, onPageChange }: ResultsPanelProps) {
  if (state.status === "idle") {
    return <Message>Saisissez un nom, un lieu ou un code d&apos;activité pour lancer une recherche.</Message>;
  }
  if (state.status === "loading") return <ResultsSkeleton />;
  if (state.status === "error") {
    return (
      <Alert color="red" role="alert">
        {state.message}
      </Alert>
    );
  }

  const { entreprises, total, page, totalPages } = state.data;
  if (entreprises.length === 0) {
    return <Message>Aucune entreprise ne correspond à ces critères. Essayez d&apos;élargir la recherche.</Message>;
  }

  return (
    <Stack aria-live="polite">
      <Text size="sm" c="dimmed">
        {total.toLocaleString("fr-FR")} entreprise{total > 1 ? "s" : ""} trouvée{total > 1 ? "s" : ""}
      </Text>
      {entreprises.map((entreprise) => (
        <EntrepriseCard key={entreprise.siren} entreprise={entreprise} />
      ))}
      {totalPages > 1 && (
        <Group justify="center">
          <Pagination total={totalPages} value={page} onChange={onPageChange} />
        </Group>
      )}
    </Stack>
  );
}
