# 00 — Migration AngularJS vers Angular 22

Statut : ARCHIVÉE

## Contexte

La migration de l'application AngularJS 1.2.9 vers Angular 22.3.0 a déjà été réalisée dans le commit dfc94b1 (Migrate AngularJS app to Angular). Cette fiche garde le périmètre et les critères de référence; elle n'est pas à rejouer.

## Objectif et périmètre

Remplacer l'application AngularJS par une application Angular avec TypeScript, configuration Angular CLI, tests automatisés et documentation adaptée.

Inclus : calculs BMI/BMR/THR, conversions d'unités, état du profil, interface et tests associés. Retirer les anciens contrôleurs, services, filtres, bibliothèques et lanceur Jasmine devenus inutiles.

Exclus : backend, stockage distant, déploiement et modification des formules ou bornes métier.

## Critères consignés

- Application construite avec Angular 22 et Angular CLI.
- Comportements essentiels décrits dans MIGRATION.md et ReadMe.md.
- Calculs et état couverts par des tests Angular/Vitest.
- Ancien code AngularJS retiré du build.
- Build et tests documentés avec leurs résultats dans MIGRATION.md.

## Vérifications et limites

MIGRATION.md consigne le build réussi, 24 tests réussis sur 3 fichiers et les contrôles non exécutés : déploiement, recette métier et compatibilité multi-navigateur. Toute amélioration ultérieure doit recevoir un nouvel identifiant et un périmètre autonome.
