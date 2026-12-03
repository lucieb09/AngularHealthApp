# Mission Codex — tâche de migration par domaine

Avant d'agir, lire `AGENTS.md`, `script/migration/config.yml`, `MIGRATION.md`, `docs/retro-documentation.md`, `docs/test-plan.md` et la fiche du domaine concerné sous `script/migration/tasks/`. Vérifier l'état Git et préserver tout changement préexistant.

La migration AngularJS 1.2.9 vers Angular 22.3.0 est déjà consignée comme réalisée. Les fiches de domaine sont des références archivées; ne pas les rejouer ni présenter les tâches comme encore à faire. Toute nouvelle migration depuis une baseline antérieure doit avoir une fiche nouvelle, une source réelle et des critères d'acceptation explicites.

Pour tout nouveau lot, traiter un seul domaine : calculs (`src/app/domain`), état (`src/app/services`) ou interface (`src/app/app.*`). Suivre l'ordre dans `script/migration/service-sequence.yml` lorsqu'il s'applique. Comparer les comportements du cahier de tests avant/après; conserver valeurs initiales, bornes, formules, conversions, arrondis et messages. Ajouter ou adapter des tests dans Vitest existant pour tout changement correspondant. Ne pas inventer les règles métier manquantes; consigner les inconnues et contrôles non exécutés.

Ne pas créer, modifier ou estimer de relevés de consommation de tokens. Ne pas créer ni modifier de schéma ou diagramme Mermaid. Ne pas modifier les fichiers/livrables de `outputs/` dans une tâche documentaire. Ne pas committer, pousser ou déployer sans demande explicite.

Mettre à jour `MIGRATION.md`, `docs/retro-documentation.md` et `docs/test-plan.md` seulement selon les preuves réellement observées. À la fin, résumer les fichiers et commandes utilisés, leurs codes retour et leurs limites. Un build ou des tests unitaires verts ne constituent pas une recette métier.
