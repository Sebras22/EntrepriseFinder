import { z } from "zod";
import type { SearchFilters } from "@/types/SearchFilters";

export const MAX_PAGE = 400;

const emptyToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

const optionalText = (schema: z.ZodType<string>) =>
  z.preprocess(emptyToUndefined, schema.optional());

export function hasCriteria(
  filters: Pick<SearchFilters, "q" | "codePostal" | "departement" | "activite">,
): boolean {
  return Boolean(filters.q || filters.codePostal || filters.departement || filters.activite);
}

export const searchFiltersSchema = z
  .object({
    q: optionalText(z.string().trim().min(2, "La recherche doit contenir au moins 2 caractères").max(200)),
    codePostal: optionalText(z.string().trim().regex(/^\d{5}$/, "Le code postal doit contenir 5 chiffres")),
    departement: optionalText(
      z.string().trim().toUpperCase().regex(/^(\d{2,3}|2[AB])$/, "Département invalide"),
    ),
    activite: optionalText(
      z.string().trim().toUpperCase().regex(/^\d{2}\.\d{2}[A-Z]$/, "Le code NAF doit ressembler à 10.71C"),
    ),
    actives: z.preprocess((value) => value === "1" || value === "true" || value === true, z.boolean()),
    page: z.preprocess(emptyToUndefined, z.coerce.number().int().min(1).max(MAX_PAGE).default(1)),
  })
  .refine((filters) => hasCriteria(filters), {
    message: "Renseignez au moins un critère de recherche",
    path: ["q"],
  });
