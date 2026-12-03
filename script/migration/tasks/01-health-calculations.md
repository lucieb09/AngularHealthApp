# 01 — Calculs et conversions

Statut : ARCHIVÉE — domaine inclus dans la migration déjà réalisée (référence `dfc94b1`).

## Périmètre

Porter les fonctions pures de calcul BMI/BMR/fréquence cardiaque, les catégories BMI, conversions et formatage de taille vers `src/app/domain/health-calculations.ts`.

## Invariants

Préserver les formules, seuils, facteurs de conversion et arrondis consignés dans `MIGRATION.md`. Ne pas modifier les règles métier sans validation distincte.

## Vérification de référence

`src/app/domain/health-calculations.spec.ts`; résultat historique agrégé dans `MIGRATION.md` : 83 tests réussis sur trois fichiers. Aucun nouveau contrôle n'est revendiqué par cette archive.
