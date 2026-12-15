import type { SearchFilters } from "@/types/SearchFilters";

export const RECHERCHE_ENTREPRISES_URL = "https://recherche-entreprises.api.gouv.fr/search";
export const PER_PAGE = 20;

export function buildSearchUrl(filters: SearchFilters): string {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.codePostal) params.set("code_postal", filters.codePostal);
  if (filters.departement) params.set("departement", filters.departement);
  if (filters.activite) params.set("activite_principale", filters.activite);
  if (filters.actives) params.set("etat_administratif", "A");
  params.set("page", String(filters.page));
  params.set("per_page", String(PER_PAGE));
  params.set("limite_matching_etablissements", "1");
  return `${RECHERCHE_ENTREPRISES_URL}?${params.toString()}`;
}
