[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [ValidatePattern('^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$')]
    [string]$TaskId
)

$ErrorActionPreference = 'Stop'
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot (Join-Path '..' '..'))).Path
Push-Location $repoRoot
try {
    function Invoke-Git {
        param([Parameter(ValueFromRemainingArguments = $true)][string[]]$GitArgs)
        & git @GitArgs
        if ($LASTEXITCODE -ne 0) {
            throw "Échec de git $($GitArgs -join ' ') (code $LASTEXITCODE)."
        }
    }

    $taskPath = Join-Path $repoRoot "script/migration/tasks/$TaskId.md"
    if (-not (Test-Path -LiteralPath $taskPath -PathType Leaf)) {
        throw "Fiche absente : script/migration/tasks/$TaskId.md"
    }
    if (Select-String -LiteralPath $taskPath -SimpleMatch 'Statut : ARCHIVÉE' -Quiet) {
        throw "La fiche $TaskId est archivée et ne peut pas être commitée comme tâche active."
    }

    $branch = (& git branch --show-current).Trim()
    if ($LASTEXITCODE -ne 0) { throw 'Impossible de lire la branche Git.' }
    $expectedBranch = "codex/migration/$TaskId"
    if ($branch -ne $expectedBranch) {
        throw "Branche attendue : '$expectedBranch'. Branche actuelle : '$branch'."
    }

    $staged = @(& git diff --cached --name-only)
    if ($LASTEXITCODE -ne 0) { throw 'Impossible de lire les fichiers préparés.' }
    if ($staged.Count -eq 0) { throw 'Aucun fichier préparé. Utilise git add sur les seuls fichiers de cette tâche.' }
    $unstaged = @(& git diff --name-only)
    if ($LASTEXITCODE -ne 0) { throw 'Impossible de lire les changements non préparés.' }
    $untracked = @(& git ls-files --others --exclude-standard)
    if ($LASTEXITCODE -ne 0) { throw 'Impossible de lire les nouveaux fichiers.' }
    if ($unstaged.Count -gt 0 -or $untracked.Count -gt 0) {
        throw 'Des changements non préparés existent. Prépare uniquement les fichiers de cette tâche.'
    }

    $forbidden = $staged | Where-Object { $_ -match '(^|/)([.]env($|[.])|secrets?(/|$))|[.](pem|key|p12|pfx)$' }
    if ($forbidden) { throw "Fichier potentiellement secret refusé : $($forbidden -join ', ')" }

    $remotes = @(& git remote)
    if ($LASTEXITCODE -ne 0 -or $remotes -notcontains 'origin') {
        throw "Le remote origin est absent ou illisible."
    }

    Write-Host 'Fichiers inclus dans le commit :' -ForegroundColor Cyan
    $staged | ForEach-Object { Write-Host "  $_" }
    Write-Host "Le script va créer un commit unique puis pousser la branche $expectedBranch vers origin."
    $answer = Read-Host 'Continuer ? (oui/non)'
    if ($answer -cne 'oui') { throw 'Action annulée.' }

    Invoke-Git diff --cached --check
    Invoke-Git commit -m "migration($TaskId): tâche atomique"
    Invoke-Git push --set-upstream origin $expectedBranch
    Write-Host 'Branche poussée. La revue et la fusion restent manuelles.' -ForegroundColor Green
}
finally {
    Pop-Location
}
