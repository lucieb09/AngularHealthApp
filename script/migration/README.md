# Outils de migration — AngularHealthApp

Ce répertoire contient la configuration, les prompts et les fiches documentant le portage AngularJS 1.2.9 vers Angular 22.3.0. Le portage est déjà réalisé; les fiches de `tasks/` et `service-sequence.yml` sont archivées et organisées par domaine : calculs, service d'état, interface, validation finale.

- `config.yml` fixe versions, périmètre, ordre des domaines et contrôles.
- `prompt.md` donne les consignes pour les tâches futures par domaine.
- `tasks/README.md` liste les fiches archivées et la procédure pour un nouveau lot.
- `verify.ps1` exécute installation, build et tests; il n'a pas été lancé pendant la création de ces documents.
- `complete-task.ps1` commit et pousse après confirmation explicite; ne pas l'utiliser sans instruction du développeur.
- `docs/retro-documentation.md` et `docs/test-plan.md` décrivent le comportement et les preuves de référence.

Aucun suivi de consommation de tokens ni schéma/diagramme Mermaid n'est créé ou modifié par ce kit.
