# Consignes Codex — AngularHealthApp

Ces consignes s'appliquent au dépôt. Avant toute évolution ou reprise de migration, lire `MIGRATION.md`, `docs/retro-documentation.md`, `docs/test-plan.md`, `script/migration/config.yml`, `script/migration/prompt.md` et la fiche du lot.

## Découpage par service

Traiter un seul domaine à la fois, dans l'ordre de `script/migration/service-sequence.yml` : calculs (`src/app/domain`), état (`src/app/services`), puis interface (`src/app/app.*`). Les fichiers d'archive décrivent le découpage de la migration déjà réalisée; ils ne constituent pas des tâches à rejouer. Toute nouvelle évolution reçoit un nouvel identifiant et un périmètre propre.

## Invariants

- Préserver les valeurs initiales, formules, arrondis, conversions, limites de saisie et résultats décrits dans la rétrodocumentation.
- Les calculs restent locaux au navigateur; le projet n'a ni backend ni base de données.
- Ne pas modifier le comportement pour faire passer un test; distinguer un défaut préexistant d'une régression.
- Ne pas inventer de résultat de contrôle. Préciser commande, environnement, code retour et limites; un build ne prouve pas l'équivalence fonctionnelle.
- Ne pas créer, modifier ou estimer de relevés de consommation de tokens dans ce chantier.
- Ne pas créer ni modifier de schéma/diagramme Mermaid dans ce chantier.
- Ne pas modifier les livrables existants sous `outputs/` dans une tâche documentaire.
- Ne pas committer, pousser ni déployer sans demande explicite.

Les commandes vérifiables sont `npm ci`, `npm run build` et `npm test -- --watch=false`; vérifier les scripts et prérequis présents avant de les lancer.
