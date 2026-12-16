import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { searchEntreprises } from "@/lib/server/searchEntreprises";

const filters = { q: "pain", actives: false, page: 1 };

const upstreamBody = {
  results: [{ siren: "108841818", nom_complet: "BOULANGERIE LE 29", etat_administratif: "A" }],
  total_results: 1,
  page: 1,
  per_page: 20,
  total_pages: 1,
};

function mockFetch(response: Response | Error) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => {
      if (response instanceof Error) throw response;
      return response instanceof Response ? response.clone() : response;
    }),
  );
}

describe("searchEntreprises", () => {
  let day = 0;

  beforeEach(() => {
    vi.useFakeTimers();
    day += 1;
    vi.setSystemTime(new Date(Date.UTC(2030, 0, day)));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("retourne les entreprises converties", async () => {
    mockFetch(Response.json(upstreamBody));
    const result = await searchEntreprises(filters);
    expect(result.total).toBe(1);
    expect(result.entreprises[0].nom).toBe("BOULANGERIE LE 29");
  });

  it("plafonne le nombre de pages à la limite acceptée", async () => {
    mockFetch(Response.json({ ...upstreamBody, total_results: 10000, total_pages: 500 }));
    const result = await searchEntreprises(filters);
    expect(result.totalPages).toBe(400);
    expect(result.total).toBe(10000);
  });

  it("signale une limite de débit amont", async () => {
    mockFetch(new Response("", { status: 429 }));
    await expect(searchEntreprises(filters)).rejects.toMatchObject({ kind: "rate_limited" });
  });

  it("signale une indisponibilité", async () => {
    mockFetch(new Response("", { status: 500 }));
    await expect(searchEntreprises(filters)).rejects.toMatchObject({ kind: "unavailable" });
  });

  it("signale une panne réseau", async () => {
    mockFetch(new Error("network"));
    await expect(searchEntreprises(filters)).rejects.toMatchObject({ kind: "unavailable" });
  });

  it("rejette une réponse qui ne respecte pas le schéma", async () => {
    mockFetch(Response.json({ results: "oops" }));
    await expect(searchEntreprises(filters)).rejects.toMatchObject({ kind: "invalid_response" });
  });

  it("bloque au-delà de 6 appels par seconde", async () => {
    mockFetch(Response.json(upstreamBody));
    for (let i = 0; i < 6; i += 1) await searchEntreprises(filters);
    await expect(searchEntreprises(filters)).rejects.toMatchObject({ kind: "rate_limited" });
  });
});
