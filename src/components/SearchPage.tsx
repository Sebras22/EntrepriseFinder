"use client";

import { Stack } from "@mantine/core";
import { useRouter, useSearchParams } from "next/navigation";
import { useEntrepriseSearch } from "@/hooks/useEntrepriseSearch";
import { filtersToQueryString, parseFilters } from "@/lib/searchParams";
import type { SearchFilters } from "@/types/SearchFilters";
import { ResultsPanel } from "./ResultsPanel";
import { SearchForm } from "./SearchForm";

const EMPTY_FILTERS: SearchFilters = { actives: true, page: 1 };

export function SearchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawQuery = searchParams.toString();

  const parsed = parseFilters(searchParams);
  const filters = parsed.success ? parsed.filters : EMPTY_FILTERS;
  const query = parsed.success ? filtersToQueryString(parsed.filters) : null;
  const errors = rawQuery !== "" && !parsed.success ? parsed.errors : [];

  const state = useEntrepriseSearch(query);

  function navigate(next: SearchFilters) {
    router.push(`/?${filtersToQueryString(next)}`);
  }

  return (
    <Stack gap="lg">
      <SearchForm key={rawQuery} initial={filters} errors={errors} onSubmit={navigate} />
      <ResultsPanel state={state} onPageChange={(page) => navigate({ ...filters, page })} />
    </Stack>
  );
}
