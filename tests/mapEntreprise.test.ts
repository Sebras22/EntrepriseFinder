import { describe, expect, it } from "vitest";
import { mapEntreprise } from "@/lib/server/mapEntreprise";

describe("mapEntreprise", () => {
  it("convertit une réponse complète", () => {
    const entreprise = mapEntreprise({
      siren: "108841818",
      nom_complet: "BOULANGERIE LE 29 (BOULANGERIE LE 29)",
      nom_raison_sociale: "BOULANGERIE LE 29",
      activite_principale: "10.71C",
      date_creation: "2026-08-18",
      tranche_effectif_salarie: "11",
      etat_administratif: "A",
      nombre_etablissements: 2,
      siege: {
        adresse: "29 RUE BOUTEILLE 69001 LYON",
        code_postal: "69001",
        libelle_commune: "LYON",
        latitude: "45.76",
        longitude: "4.82",
      },
      dirigeants: [
        { nom: "DRINE", prenoms: "AMMAR", qualite: "Président de SAS", type_dirigeant: "personne physique" },
        { denomination: "HOLDING SA", qualite: "Commissaire aux comptes", type_dirigeant: "personne morale" },
      ],
    });
    expect(entreprise).toEqual({
      siren: "108841818",
      nom: "BOULANGERIE LE 29",
      codeNaf: "10.71C",
      dateCreation: "2026-08-18",
      effectif: "10 à 19 salariés",
      estActive: true,
      adresse: "29 RUE BOUTEILLE 69001 LYON",
      codePostal: "69001",
      commune: "LYON",
      coordonnees: { lat: 45.76, lng: 4.82 },
      dirigeants: [
        { nom: "AMMAR DRINE", qualite: "Président de SAS", estPersonneMorale: false },
        { nom: "HOLDING SA", qualite: "Commissaire aux comptes", estPersonneMorale: true },
      ],
      nombreEtablissements: 2,
    });
  });

  it("tolère les champs manquants", () => {
    const entreprise = mapEntreprise({ siren: "123456789", etat_administratif: "C", siege: null });
    expect(entreprise.nom).toBe("123456789");
    expect(entreprise.estActive).toBe(false);
    expect(entreprise.coordonnees).toBeNull();
    expect(entreprise.dirigeants).toEqual([]);
    expect(entreprise.effectif).toBeNull();
    expect(entreprise.nombreEtablissements).toBe(1);
  });

  it("ignore des coordonnées non numériques", () => {
    const entreprise = mapEntreprise({ siren: "1", siege: { latitude: "x", longitude: "4" } });
    expect(entreprise.coordonnees).toBeNull();
  });
});
