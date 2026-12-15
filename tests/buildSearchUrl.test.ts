import { describe, expect, it } from "vitest";
import { buildSearchUrl } from "@/lib/server/buildSearchUrl";

describe("buildSearchUrl", () => {
  it("traduit les filtres en paramètres de l'API", () => {
    const url = new URL(
      buildSearchUrl({
        q: "boulangerie",
        codePostal: "69001",
        departement: "69",
        activite: "10.71C",
        actives: true,
        page: 2,
      }),
    );
    expect(url.origin + url.pathname).toBe("https://recherche-entreprises.api.gouv.fr/search");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      q: "boulangerie",
      code_postal: "69001",
      departement: "69",
      activite_principale: "10.71C",
      etat_administratif: "A",
      page: "2",
      per_page: "20",
      limite_matching_etablissements: "1",
    });
  });

  it("n'envoie pas les filtres absents", () => {
    const url = new URL(buildSearchUrl({ q: "pain", actives: false, page: 1 }));
    expect(url.searchParams.has("code_postal")).toBe(false);
    expect(url.searchParams.has("etat_administratif")).toBe(false);
  });
});
