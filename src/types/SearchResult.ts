import type { Entreprise } from "./Entreprise";

export interface SearchResult {
  entreprises: Entreprise[];
  total: number;
  page: number;
  totalPages: number;
}
