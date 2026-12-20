# install.ps1 install | restore  (close the game first; run from this folder)
param([Parameter(Mandatory)][ValidateSet('install','restore')]$Mode, [string]$Instance)
$ErrorActionPreference = 'Stop'
if (-not $Instance) { $Instance = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..\..')).Path }
$jar = Join-Path $Instance 'mods\adastra-1.21.1-1.16.26-neoforge.jar'
$orig = Join-Path $PSScriptRoot '..\original.jar'
$patched = Join-Path $PSScriptRoot 'patched.jar'
$known = @{
  'b8d1441e284db2e1e8ce5ffe739452633c90725312e476db8d8a0a4b64126856' = 'original'
  '7f14a1b57c8c9b1575d325d786189437afa02b134e2915f00298f543c1148c23' = 'earlier patched build (no item tank)'
  (Get-FileHash $patched -Algorithm SHA256).Hash.ToLower() = 'patched'
}
$cur = (Get-FileHash $jar -Algorithm SHA256).Hash.ToLower()
if (-not $known.ContainsKey($cur)) { throw "Unknown installed JAR hash $cur" }
$src = if ($Mode -eq 'install') { $patched } else { $orig }
Copy-Item $src "$jar.tmp" -Force
Move-Item "$jar.tmp" $jar -Force
"$Mode done: " + (Get-FileHash $jar -Algorithm SHA256).Hash.ToLower()


