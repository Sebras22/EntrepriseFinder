import { Badge, Group, Paper, Text } from "@mantine/core";
import { formatDate } from "@/lib/formatDate";
import type { Entreprise } from "@/types/Entreprise";

interface EntrepriseCardProps {
  entreprise: Entreprise;
}

interface RowProps {
  label: string;
  value: string | null;
}

function Row({ label, value }: RowProps) {
  if (!value) return null;
  return (
    <Text size="sm" c="dimmed">
      <Text span fw={600} c="dark">
        {label}
      </Text>{" "}
      {value}
    </Text>
  );
}

export function EntrepriseCard({ entreprise }: EntrepriseCardProps) {
  const dirigeants = entreprise.dirigeants.slice(0, 3);
  const restants = entreprise.dirigeants.length - dirigeants.length;
  const dirigeantsLabel =
    dirigeants.length === 0
      ? null
      : dirigeants.map((d) => (d.qualite ? `${d.nom} (${d.qualite})` : d.nom)).join(", ") +
        (restants > 0 ? ` et ${restants} autre${restants > 1 ? "s" : ""}` : "");

  return (
    <Paper component="article" withBorder shadow="xs" radius="lg" p="lg">
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <Text fw={600} size="lg">
          {entreprise.nom}
        </Text>
        <Badge color={entreprise.estActive ? "teal" : "gray"} variant="light">
          {entreprise.estActive ? "Active" : "Cessée"}
        </Badge>
      </Group>
      <Row label="SIREN" value={entreprise.siren} />
      <Row label="NAF" value={entreprise.codeNaf} />
      <Row label="Adresse" value={entreprise.adresse} />
      <Row label="Créée le" value={formatDate(entreprise.dateCreation)} />
      <Row label="Effectif" value={entreprise.effectif} />
      <Row label="Dirigeants" value={dirigeantsLabel} />
    </Paper>
  );
}
