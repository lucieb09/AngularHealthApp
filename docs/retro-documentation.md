# Rétrodocumentation — AngularHealthApp

## Périmètre et état

Le dépôt contient le portage d'un calculateur de santé AngularJS 1.2.9 vers Angular 22.3.0. Le rapport historique indique que le portage a été réalisé dans le commit `dfc94b1`. Le checkout courant est déjà Angular; cette documentation décrit le comportement observé dans le code présent et les décisions consignées, sans prétendre avoir réexécuté la migration.

L'application s'exécute dans le navigateur. Aucun backend, stockage distant, authentification ou base de données n'est configuré.

## Découpage fonctionnel et technique

| Domaine | Sources Angular | Responsabilité | Références de tests |
|---|---|---|---|
| Calculs et conversions | `src/app/domain/health-calculations.ts` | BMI, BMR, fréquence cardiaque cible, conversions impériales/métriques, catégories BMI et formatage de taille. | `src/app/domain/health-calculations.spec.ts` |
| Profil et état | `src/app/services/health-state.service.ts` | Signaux d'unité et de profil; valeurs initiales; validation des poids et âges; conversion des entrées vers les unités canoniques. | `src/app/services/health-state.service.spec.ts` |
| Interface du calculateur | `src/app/app.ts`, `app.html`, `app.css` | Contrôles de saisie et bascules; connexion du service aux fonctions de calcul; affichage des résultats et messages de validation. | `src/app/app.spec.ts` |
| Configuration Angular | `src/app/app.config.ts`, `angular.json`, `package.json` | Bootstrap, build, dépendances et exécution des tests. | Build et suite Vitest décrits dans `MIGRATION.md` |

## Comportements de référence consignés

- Profil initial : masculin, 60 pouces, 130 livres, 40 ans; unité U.S. activée.
- Les unités d'affichage basculent entre U.S. et métrique; l'état canonique reste en pouces et livres.
- Taille affichée : limites U.S. 24–84 pouces et métriques 60–215 cm. La taille métrique est arrondie au centimètre dans le libellé, comme dans l'interface d'origine.
- Poids : limites affichées 20–400 lb ou 9–182 kg; le service conserve la dernière valeur valide si l'entrée est invalide.
- Âge : 13–120 ans; le service conserve la dernière valeur valide si l'entrée est invalide.
- Les résultats affichés sont BMI avec catégorie, BMR selon la valeur de genre utilisée par la formule et fréquence cardiaque cible entre 50 % et 85 % de `220 - âge`.
- Les formules, seuils et facteurs historiques, dont 2,205 pour la conversion livres/kilogrammes, sont documentés dans le rapport de migration et le code de calcul.
- Les messages de validité visibles sont rendus par les contrôles HTML et les libellés de `app.html`.

Ces comportements décrivent le code présent et les choix consignés. La validation métier des formules et des limites reste à confirmer par le propriétaire produit, comme le signale `MIGRATION.md`.

## Limites des preuves

Le rapport `MIGRATION.md` consigne un build réussi et 83 tests réussis répartis dans trois fichiers, ainsi que l'absence de recette métier, de vérification multi-navigateur, de CI et de déploiement. Ces résultats sont historiques; ils ne sont pas rejoués par la création de cette rétrodocumentation.
