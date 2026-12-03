# Fiches de migration par domaine

Le portage AngularJS 1.2.9 vers Angular 22.3.0 est déjà réalisé et documenté dans `MIGRATION.md`. Les fiches ci-dessous sont des archives qui rendent visible le découpage par domaine; elles ne doivent pas être exécutées comme des tâches actives.

| Ordre | Domaine | Sources | Tests | Statut |
|---|---|---|---|---|
| 1 | Calculs et conversions | `src/app/domain/health-calculations.ts` | `src/app/domain/health-calculations.spec.ts` | Archivé |
| 2 | État du profil | `src/app/services/health-state.service.ts` | `src/app/services/health-state.service.spec.ts` | Archivé |
| 3 | Interface | `src/app/app.ts`, `app.html`, `app.css` | `src/app/app.spec.ts` | Archivé |
| 4 | Validation finale | Application complète | `docs/test-plan.md` | Résultats historiques dans `MIGRATION.md` |

Pour un changement futur, créer une nouvelle fiche autonome avec un nouvel identifiant et le statut `À FAIRE`; ne pas réutiliser les archives. Le script `complete-task.ps1` peut committer et pousser après confirmation : ne le lancer qu'à la demande explicite du développeur.
