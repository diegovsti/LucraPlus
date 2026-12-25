param([Parameter(Mandatory)][ValidateSet('start','stop','status')][string]$Acao)
$ErrorActionPreference = 'Stop'
$root = Resolve-Path "$PSScriptRoot/../.."
$ctl = Join-Path $root '.local/node_modules/@embedded-postgres/windows-x64/native/bin/pg_ctl.exe'
$data = Join-Path $root '.local/data'
if (!(Test-Path $ctl) -or !(Test-Path "$data/PG_VERSION")) {
    throw 'Cluster local ausente. Use pnpm db:up com Docker.'
}
if ($Acao -eq 'start') {
    & $ctl -D $data -l "$root/.local/server.log" -o '-h 127.0.0.1 -p 55432' -w start
} else {
    & $ctl -D $data $Acao
}
exit $LASTEXITCODE
