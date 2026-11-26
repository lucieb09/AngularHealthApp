# Mission Codex — tâche de migration ciblée

Avant d'agir, lire les consignes du dépôt, notamment AGENTS.md s'il existe, script/migration/config.yml, MIGRATION.md et la fiche demandée sous script/migration/tasks/.

Traiter uniquement cette fiche et ses critères d'acceptation. Examiner d'abord l'état Git. Ne pas remplacer les changements préexistants. Confirmer versions, commandes et limites dans le dépôt; ne pas inventer de résultats.

Apporter des changements petits et réversibles. Préserver les comportements décrits dans MIGRATION.md, notamment conversions, bornes et formules. Ne pas modifier les règles métier pour faire passer un test. Ne pas introduire ni exposer de secret.

Mettre à jour MIGRATION.md avec les fichiers touchés, les commandes réellement exécutées et leurs résultats, les contrôles non exécutés, les limites et les décisions requises. Distinguer un build réussi d'une validation fonctionnelle complète.

À la fin, résumer le diff et les vérifications. Ne pas créer de commit ni pousser automatiquement; le développeur relit puis prépare explicitement les seuls fichiers de la tâche avant de lancer script/migration/complete-task.ps1 -TaskId <id>.
