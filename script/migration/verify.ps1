[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot (Join-Path '..' '..'))).Path
Push-Location $repoRoot
try {
    if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
        throw 'Node.js est introuvable. Voir ReadMe.md pour les versions prises en charge.'
    }
    if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
        throw 'npm est introuvable. AngularHealthApp requiert npm 11.'
    }

    Write-Host 'Versions installées' -ForegroundColor Cyan
    & node --version
    if ($LASTEXITCODE -ne 0) { throw "node --version a échoué (code $LASTEXITCODE)." }
    & npm --version
    if ($LASTEXITCODE -ne 0) { throw "npm --version a échoué (code $LASTEXITCODE)." }

    $checks = @(
        @{ Name = 'Installation reproductible'; Args = @('ci') },
        @{ Name = 'Build de production'; Args = @('run', 'build') },
        @{ Name = 'Tests sans watch'; Args = @('test', '--', '--watch=false') }
    )
    foreach ($check in $checks) {
        Write-Host (([Environment]::NewLine) + '> npm ' + ($check.Args -join ' ')) -ForegroundColor Cyan
        $npmArgs = $check.Args
        & npm @npmArgs
        if ($LASTEXITCODE -ne 0) {
            throw "$($check.Name) en échec (code $LASTEXITCODE)."
        }
    }

    Write-Host (([Environment]::NewLine) + 'Tous les contrôles configurés ont réussi.') -ForegroundColor Green
}
finally {
    Pop-Location
}
