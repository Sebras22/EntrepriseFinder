import type { SearchFilters } from "@/types/SearchFilters";
import { searchFiltersSchema } from "./schemas/searchFilters";

export type ParseFiltersResult =
  | { success: true; filters: SearchFilters }
  | { success: false; errors: string[] };

export function parseFilters(params: URLSearchParams): ParseFiltersResult {
  const parsed = searchFiltersSchema.safeParse({
    q: params.get("q") ?? undefined,
    codePostal: params.get("codePostal") ?? undefined,
    departement: params.get("departement") ?? undefined,
    activite: params.get("activite") ?? undefined,
    actives: params.get("actives") ?? undefined,
    page: params.get("page") ?? undefined,
  });
  if (!parsed.success) {
    return { success: false, errors: parsed.error.issues.map((issue) => issue.message) };
  }
  return { success: true, filters: parsed.data };
}

export function filtersToQueryString(filters: SearchFilters): string {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.codePostal) params.set("codePostal", filters.codePostal);
  if (filters.departement) params.set("departement", filters.departement);
  if (filters.activite) params.set("activite", filters.activite);
  if (filters.actives) params.set("actives", "1");
  if (filters.page > 1) params.set("page", String(filters.page));
  return params.toString();
}
