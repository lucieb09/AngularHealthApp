# Outils de migration — AngularHealthApp

Ce dossier reprend le processus du projet de référence en l'adaptant à AngularHealthApp. Il réunit configuration, consignes, fiche et scripts.

- config.yml : versions, stratégie et commandes du projet.
- prompt.md : consigne commune pour une tâche.
- tasks/00-angularjs-to-angular22.md : fiche historique archivée.
- verify.ps1 : installation reproductible, build et tests.
- complete-task.ps1 : contrôle les changements préparés, puis commit et push après confirmation.

La migration AngularJS 1.2.9 vers Angular 22.3.0 est déjà réalisée. Pour un nouveau lot, ajouter une fiche tasks/<id>.md avec « Statut : À FAIRE », créer la branche codex/migration/<id>, lancer les vérifications, puis préparer explicitement les seuls fichiers concernés.

Depuis la racine du dépôt, sous PowerShell :
    ./script/migration/verify.ps1
    git switch -c codex/migration/<id>
    # Après revue et git add explicite :
    ./script/migration/complete-task.ps1 -TaskId <id>

Le script de commit demande confirmation et pousse vers origin. Il ne fusionne pas et ne crée pas de pull request. Les commandes et l'historique figurent dans MIGRATION.md. Les scripts n'ont pas été exécutés pendant leur création.
