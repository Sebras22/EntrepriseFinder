"use client";

import { useEffect, useState } from "react";
import type { ApiError } from "@/types/ApiError";
import type { SearchResult } from "@/types/SearchResult";

export type SearchState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: SearchResult }
  | { status: "error"; message: string };

interface Settled {
  query: string;
  outcome: { data: SearchResult } | { message: string };
}

export function useEntrepriseSearch(query: string | null): SearchState {
  const [settled, setSettled] = useState<Settled | null>(null);

  useEffect(() => {
    if (query === null) return;
    const controller = new AbortController();

    fetch(`/api/entreprises?${query}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          const body = (await response.json().catch(() => null)) as ApiError | null;
          return { message: body?.error ?? "La recherche a échoué" };
        }
        return { data: (await response.json()) as SearchResult };
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return null;
        return { message: "Impossible de joindre le serveur" };
      })
      .then((outcome) => {
        if (outcome) setSettled({ query, outcome });
      });

    return () => controller.abort();
  }, [query]);

  if (query === null) return { status: "idle" };
  if (!settled || settled.query !== query) return { status: "loading" };
  if ("data" in settled.outcome) return { status: "success", data: settled.outcome.data };
  return { status: "error", message: settled.outcome.message };
}
