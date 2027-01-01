$ErrorActionPreference = "Stop"
Push-Location $PSScriptRoot
try {
    Write-Host "Running Blood tests..." -ForegroundColor Cyan
    blood test
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    Write-Host "Building docs/bloodbook.wasm..." -ForegroundColor Cyan
    blood build bloodbook.main --target wasm32-unknown-unknown --emit cdylib --release -o docs/bloodbook.wasm
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    $item = Get-Item docs/bloodbook.wasm
    Write-Host ("Built docs/bloodbook.wasm ({0:N0} bytes)" -f $item.Length) -ForegroundColor Green
} finally {
    Pop-Location
}
