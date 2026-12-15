import { z } from "zod";

const nullableString = z.string().nullish();

const dirigeantSchema = z.object({
  nom: nullableString,
  prenoms: nullableString,
  denomination: nullableString,
  qualite: nullableString,
  type_dirigeant: nullableString,
});

const siegeSchema = z.object({
  adresse: nullableString,
  code_postal: nullableString,
  libelle_commune: nullableString,
  latitude: nullableString,
  longitude: nullableString,
});

const resultSchema = z.object({
  siren: z.string(),
  nom_complet: nullableString,
  nom_raison_sociale: nullableString,
  activite_principale: nullableString,
  date_creation: nullableString,
  tranche_effectif_salarie: nullableString,
  etat_administratif: nullableString,
  nombre_etablissements: z.number().nullish(),
  siege: siegeSchema.nullish(),
  dirigeants: z.array(dirigeantSchema).nullish(),
});

export const upstreamResponseSchema = z.object({
  results: z.array(resultSchema),
  total_results: z.number(),
  page: z.number(),
  per_page: z.number(),
  total_pages: z.number(),
});

export type UpstreamResult = z.infer<typeof resultSchema>;
