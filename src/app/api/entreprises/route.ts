import type { NextRequest } from "next/server";
import { parseFilters } from "@/lib/searchParams";
import { createRateLimiter } from "@/lib/server/rateLimiter";
import { searchEntreprises } from "@/lib/server/searchEntreprises";
import { UpstreamError } from "@/lib/server/UpstreamError";
import type { ApiError } from "@/types/ApiError";

const clientLimiter = createRateLimiter(30, 60_000);

function errorResponse(body: ApiError, status: number, headers?: HeadersInit) {
  return Response.json(body, { status, headers });
}

function clientKey(request: NextRequest): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

export async function GET(request: NextRequest) {
  if (!clientLimiter.consume(clientKey(request))) {
    return errorResponse({ error: "Trop de requêtes, réessayez dans une minute" }, 429, {
      "Retry-After": "60",
    });
  }

  const parsed = parseFilters(request.nextUrl.searchParams);
  if (!parsed.success) {
    return errorResponse({ error: "Paramètres invalides", details: parsed.errors }, 400);
  }

  try {
    const result = await searchEntreprises(parsed.filters);
    return Response.json(result, {
      headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" },
    });
  } catch (error) {
    if (error instanceof UpstreamError) {
      if (error.kind === "rate_limited") {
        return errorResponse({ error: "Service momentanément saturé, réessayez dans un instant" }, 429, {
          "Retry-After": "2",
        });
      }
      return errorResponse({ error: "Le service de recherche est indisponible" }, 502);
    }
    return errorResponse({ error: "Erreur interne" }, 500);
  }
}
