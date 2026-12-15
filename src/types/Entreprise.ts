import type { Coordonnees } from "./Coordonnees";
import type { Dirigeant } from "./Dirigeant";

export interface Entreprise {
  siren: string;
  nom: string;
  codeNaf: string | null;
  dateCreation: string | null;
  effectif: string | null;
  estActive: boolean;
  adresse: string | null;
  codePostal: string | null;
  commune: string | null;
  coordonnees: Coordonnees | null;
  dirigeants: Dirigeant[];
  nombreEtablissements: number;
}
