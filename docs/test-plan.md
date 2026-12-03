# Cahier de tests — AngularHealthApp

Les cas ci-dessous sont des références à comparer à l'implémentation actuelle. Le statut « consigné » reprend le rapport historique; il ne signifie pas que les contrôles ont été rejoués pendant la rédaction de ce cahier. Utiliser uniquement des valeurs synthétiques.

## Scénarios fonctionnels

| ID | Domaine | Parcours et résultat attendu | Preuve actuelle |
|---|---|---|---|
| F-01 | Calculs | BMI calculé et arrondi à une décimale; catégorie selon les seuils 18,5, 25 et 30. | Tests dans `health-calculations.spec.ts`; rapport historique: suite réussie. |
| F-02 | Calculs | BMR homme/femme calculé avec les formules existantes et arrondi inférieur. | Tests de formules dans `health-calculations.spec.ts`. |
| F-03 | Calculs | Fréquence cardiaque cible renvoie 50 % et 85 % de `220 - âge`, selon les arrondis existants. | Test de formule dans `health-calculations.spec.ts`. |
| F-04 | Calculs | Conversions pouces/pieds/centimètres et livres/kilogrammes; formatage de la taille U.S./métrique. | Tests de conversions et formatage dans `health-calculations.spec.ts`. |
| F-05 | État | Initialisation à homme, 60 in, 130 lb, 40 ans et unités U.S.; bascules de genre et d'unités. | Tests dans `health-state.service.spec.ts`. |
| F-06 | État | Entrées valides de taille, poids et âge mettent à jour le profil canonique; saisies invalides ne remplacent pas la dernière valeur valide. | Tests de service et d'interface existants. |
| F-07 | Interface | Au chargement, l'interface affiche les estimations initiales consignées; les boutons mettent à jour l'affichage et l'état. | Tests dans `app.spec.ts`. |
| F-08 | Interface | Les limites, unités, libellés et erreurs de validation correspondent au système d'unités choisi. | Assertions dans `app.spec.ts`; revue navigateur manuelle non consignée. |

## Contrôles techniques

| ID | Contrôle | Commande | État historique dans `MIGRATION.md` |
|---|---|---|---|
| T-01 | Installation reproductible | `npm ci` | À rejouer si la reproductibilité est à confirmer. |
| T-02 | Build de production | `npm run build` | Réussi selon le rapport du 23 novembre 2026. |
| T-03 | Tests | `npm test -- --watch=false` | 83 tests réussis sur 3 fichiers selon le rapport du 23 novembre 2026. |
| T-04 | Lint | Aucune commande configurée dans `package.json` | Non configuré dans l'état documenté. |
| T-05 | Compatibilité navigateur et recette métier | Procédure manuelle à définir avec le propriétaire produit | Non exécutée selon le rapport historique. |
| T-06 | Déploiement/CI | Selon l'environnement cible approuvé | Non exécuté; aucune CI n'est ajoutée par ce cahier. |

## Enregistrement d'une nouvelle exécution

Pour chaque cas réellement exécuté, noter le commit, la date, l'environnement, les étapes, le résultat observé, le statut (réussi/échoué/bloqué/non exécuté), la preuve non sensible et les limites. Distinguer une nouvelle mesure d'un résultat repris du rapport historique.
