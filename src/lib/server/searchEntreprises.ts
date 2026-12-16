import { MAX_PAGE } from "@/lib/schemas/searchFilters";
import type { SearchFilters } from "@/types/SearchFilters";
import type { SearchResult } from "@/types/SearchResult";
import { buildSearchUrl } from "./buildSearchUrl";
import { mapEntreprise } from "./mapEntreprise";
import { createRateLimiter } from "./rateLimiter";
import { UpstreamError } from "./UpstreamError";
import { upstreamResponseSchema } from "./upstreamSchema";

const CACHE_SECONDS = 3600;
const UPSTREAM_TIMEOUT_MS = 8000;
const upstreamLimiter = createRateLimiter(6, 1000);

export async function searchEntreprises(filters: SearchFilters): Promise<SearchResult> {
  if (!upstreamLimiter.consume("upstream")) {
    throw new UpstreamError("rate_limited", "Trop de requêtes vers l'API Recherche d'entreprises");
  }

  let response: Response;
  try {
    response = await fetch(buildSearchUrl(filters), {
      headers: { Accept: "application/json" },
      next: { revalidate: CACHE_SECONDS },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
  } catch {
    throw new UpstreamError("unavailable", "L'API Recherche d'entreprises ne répond pas");
  }

  if (response.status === 429) {
    throw new UpstreamError("rate_limited", "Limite de débit de l'API Recherche d'entreprises atteinte");
  }
  if (!response.ok) {
    throw new UpstreamError("unavailable", `L'API Recherche d'entreprises a répondu ${response.status}`);
  }

  const parsed = upstreamResponseSchema.safeParse(await response.json().catch(() => null));
  if (!parsed.success) {
    throw new UpstreamError("invalid_response", "Réponse inattendue de l'API Recherche d'entreprises");
  }

  const { results, total_results, page, total_pages } = parsed.data;
  return {
    entreprises: results.map(mapEntreprise),
    total: total_results,
    page,
    totalPages: Math.min(total_pages, MAX_PAGE),
  };
}
