import { describe, expect, it } from "vitest";
import { filtersToQueryString, parseFilters } from "@/lib/searchParams";

const parse = (query: string) => parseFilters(new URLSearchParams(query));

describe("parseFilters", () => {
  it("accepte un nom et applique les valeurs par défaut", () => {
    expect(parse("q=boulangerie")).toEqual({
      success: true,
      filters: { q: "boulangerie", actives: false, page: 1 },
    });
  });

  it("ignore les champs vides", () => {
    const result = parse("q=&codePostal=69001");
    expect(result.success && result.filters.q).toBeUndefined();
    expect(result.success && result.filters.codePostal).toBe("69001");
  });

  it("refuse une recherche sans critère", () => {
    expect(parse("actives=1&page=2").success).toBe(false);
  });

  it("refuse un code postal invalide", () => {
    const result = parse("codePostal=6900");
    expect(!result.success && result.errors).toContain("Le code postal doit contenir 5 chiffres");
  });

  it("normalise le département et le code NAF en majuscules", () => {
    const result = parse("departement=2a&activite=10.71c");
    expect(result.success && result.filters.departement).toBe("2A");
    expect(result.success && result.filters.activite).toBe("10.71C");
  });

  it("borne la page", () => {
    expect(parse("q=abc&page=0").success).toBe(false);
    expect(parse("q=abc&page=401").success).toBe(false);
    expect(parse("q=abc&page=3").success).toBe(true);
  });

  it("refuse une requête d'un seul caractère", () => {
    expect(parse("q=a").success).toBe(false);
  });
});

describe("filtersToQueryString", () => {
  it("omet les valeurs par défaut et fait l'aller-retour", () => {
    const qs = filtersToQueryString({ q: "pain", departement: "69", actives: true, page: 1 });
    expect(qs).toBe("q=pain&departement=69&actives=1");
    const back = parse(qs);
    expect(back.success && back.filters).toEqual({ q: "pain", departement: "69", actives: true, page: 1 });
  });

  it("inclut la page à partir de 2", () => {
    expect(filtersToQueryString({ q: "pain", actives: false, page: 2 })).toBe("q=pain&page=2");
  });
});
