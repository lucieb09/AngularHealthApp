# 02 — Service d'état du profil

Statut : ARCHIVÉE — domaine inclus dans la migration déjà réalisée (référence `dfc94b1`).

## Périmètre

Porter l'état des unités et du profil vers `src/app/services/health-state.service.ts`, avec les conversions d'entrée et la conservation des dernières valeurs valides.

## Invariants

Profil initial homme, 60 pouces, 130 livres, 40 ans; stockage canonique en pouces/livres; bascule d'unité sans perte du profil; poids de 20–400 lb et âge de 13–120 ans selon les validations présentes.

## Vérification de référence

`src/app/services/health-state.service.spec.ts` et scénarios F-05/F-06 dans `docs/test-plan.md`. Résultats historiques agrégés dans `MIGRATION.md`; cette archive n'ajoute pas de nouveau résultat.
