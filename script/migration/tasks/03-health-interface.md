# 03 — Interface du calculateur

Statut : ARCHIVÉE — domaine inclus dans la migration déjà réalisée (référence `dfc94b1`).

## Périmètre

Porter le composant, son template et son style vers `src/app/app.ts`, `app.html` et `app.css`; relier contrôles, service d'état et fonctions de calcul.

## Invariants

Préserver les valeurs initiales visibles, bascules U.S./métrique et de genre, limites des champs, messages de validation, résultats et catégories.

## Vérification de référence

`src/app/app.spec.ts` et scénarios F-07/F-08 dans `docs/test-plan.md`. La recette navigateur multi-version n'est pas rapportée comme exécutée dans `MIGRATION.md`.
