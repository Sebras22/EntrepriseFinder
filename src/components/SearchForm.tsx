"use client";

import { Alert, Button, Checkbox, Group, Paper, SimpleGrid, Stack, TextInput } from "@mantine/core";
import type { FormEvent } from "react";
import type { SearchFilters } from "@/types/SearchFilters";

interface SearchFormProps {
  initial: SearchFilters;
  errors: string[];
  onSubmit: (filters: SearchFilters) => void;
}

function field(data: FormData, name: string): string | undefined {
  const value = data.get(name);
  return typeof value === "string" && value.trim() !== "" ? value.trim() : undefined;
}

export function SearchForm({ initial, errors, onSubmit }: SearchFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onSubmit({
      q: field(data, "q"),
      codePostal: field(data, "codePostal"),
      departement: field(data, "departement"),
      activite: field(data, "activite"),
      actives: data.get("actives") === "on",
      page: 1,
    });
  }

  return (
    <Paper component="form" onSubmit={handleSubmit} withBorder shadow="xs" radius="lg" p="lg">
      <Stack gap="md">
        <TextInput
          name="q"
          type="search"
          label="Nom, SIREN, SIRET ou mots-clés"
          placeholder="Ex. boulangerie, 552032534"
          defaultValue={initial.q}
        />
        <SimpleGrid cols={{ base: 1, sm: 3 }}>
          <TextInput
            name="codePostal"
            label="Code postal"
            placeholder="69001"
            inputMode="numeric"
            maxLength={5}
            defaultValue={initial.codePostal}
          />
          <TextInput
            name="departement"
            label="Département"
            placeholder="69, 2A"
            maxLength={3}
            defaultValue={initial.departement}
          />
          <TextInput
            name="activite"
            label="Code NAF"
            placeholder="10.71C"
            maxLength={6}
            defaultValue={initial.activite}
          />
        </SimpleGrid>
        <Group justify="space-between">
          <Checkbox name="actives" label="Entreprises actives uniquement" defaultChecked={initial.actives} />
          <Button type="submit">Rechercher</Button>
        </Group>
        {errors.length > 0 && (
          <Alert color="red" role="alert">
            {errors.map((message) => (
              <div key={message}>{message}</div>
            ))}
          </Alert>
        )}
      </Stack>
    </Paper>
  );
}
