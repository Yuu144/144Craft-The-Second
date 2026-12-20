# Ad Astra 1.16.26 tier-rockets-1 - DO NOT UPDATE

Mod: Ad Astra 1.21.1-1.16.26 NeoForge. Installed: `mods/adastra-1.21.1-1.16.26-neoforge.jar`.
Purpose: per-tier rocket tank and launch cost for Tier 1-4 (vanilla Ad Astra hardcodes tank 3000 mB
and uses one global launchFuelCost / launchEfficientFuelCost).

| Tier | Tank mB | Fuel cost mB | Cryo cost mB |
| --- | --- | --- | --- |
| 1 | 5000 | 4000 | 2000 |
| 2 | 5000 | 5000 | 2500 |
| 3 | 6000 | 6000 | 3000 |
| 4 | 7000 | 7000 | 3500 |

Tier 5+ (Adastraplanets) and unknown tiers keep old behavior (tank 3000, config costs).

Changes: `Rocket.<init>` tank 3000 -> `RocketTiers.capacity(properties)`;
`Rocket.consumeFuel` config costs -> `RocketTiers.cost(properties, efficient)`.
`VehicleItem.getFluids` item tank 3000 -> `RocketTiers.itemCapacity(type)` (rovers keep 3000).
New class `RocketTiers` is generated in PatchAdAstra.java (ASM). Table is in PatchAdAstra.java (TANK, COST).

Build: `powershell -File build.ps1` (Java 17+, ASM in lib/). Install: `powershell -File install.ps1 install`.
Restore original: `powershell -File install.ps1 restore`. Close the game first.
Original: ../original.jar. Hashes: SHA256SUMS.

