# Builds patched.jar from ../original.jar (needs Java 17+ with jdk.compiler not required; ASM in lib/)
$ErrorActionPreference = 'Stop'
$base = $PSScriptRoot
$orig = Join-Path $base '..\original.jar'
$expected = 'b8d1441e284db2e1e8ce5ffe739452633c90725312e476db8d8a0a4b64126856'
if ((Get-FileHash $orig -Algorithm SHA256).Hash.ToLower() -ne $expected) { throw 'original.jar hash mismatch' }
$cp = (@('asm-9.10.1.jar','asm-tree-9.10.1.jar','asm-analysis-9.10.1.jar') | % { Join-Path $base "lib\$_" }) -join ';'
& java -cp $cp (Join-Path $base 'PatchAdAstra.java') $orig (Join-Path $base 'patched.jar')
if ($LASTEXITCODE -ne 0) { throw 'patch failed' }
(Get-FileHash (Join-Path $base 'patched.jar') -Algorithm SHA256).Hash.ToLower()
