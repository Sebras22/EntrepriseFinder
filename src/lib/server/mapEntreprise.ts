import { effectifLabel } from "@/lib/effectif";
import type { Coordonnees } from "@/types/Coordonnees";
import type { Dirigeant } from "@/types/Dirigeant";
import type { Entreprise } from "@/types/Entreprise";
import type { UpstreamResult } from "./upstreamSchema";

type UpstreamDirigeant = NonNullable<UpstreamResult["dirigeants"]>[number];

function mapDirigeant(dirigeant: UpstreamDirigeant): Dirigeant | null {
  const estPersonneMorale = dirigeant.type_dirigeant === "personne morale";
  const nom = estPersonneMorale
    ? dirigeant.denomination
    : [dirigeant.prenoms, dirigeant.nom].filter(Boolean).join(" ");
  if (!nom) return null;
  return { nom, qualite: dirigeant.qualite ?? null, estPersonneMorale };
}

function mapCoordonnees(
  latitude: string | null | undefined,
  longitude: string | null | undefined,
): Coordonnees | null {
  if (!latitude || !longitude) return null;
  const lat = Number(latitude);
  const lng = Number(longitude);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  return { lat, lng };
}

export function mapEntreprise(result: UpstreamResult): Entreprise {
  const siege = result.siege;
  return {
    siren: result.siren,
    nom: result.nom_raison_sociale || result.nom_complet || result.siren,
    codeNaf: result.activite_principale ?? null,
    dateCreation: result.date_creation ?? null,
    effectif: effectifLabel(result.tranche_effectif_salarie),
    estActive: result.etat_administratif === "A",
    adresse: siege?.adresse ?? null,
    codePostal: siege?.code_postal ?? null,
    commune: siege?.libelle_commune ?? null,
    coordonnees: mapCoordonnees(siege?.latitude, siege?.longitude),
    dirigeants: (result.dirigeants ?? []).flatMap((d) => mapDirigeant(d) ?? []),
    nombreEtablissements: result.nombre_etablissements ?? 1,
  };
}
