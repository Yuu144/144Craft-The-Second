

// kubejs/server_scripts/dimension_armor.js

const TARGET_DIMENSIONS = [
  // Ad Astra: Planets
  'ad_astra:moon',
  'ad_astra:mars',
  'ad_astra:venus',
  'ad_astra:mercury',
  'ad_astra:glacio',

  // Ad Astra: Orbits
  'ad_astra:earth_orbit',
  'ad_astra:moon_orbit',
  'ad_astra:mars_orbit',
  'ad_astra:venus_orbit',
  'ad_astra:mercury_orbit',
  'ad_astra:glacio_orbit',

  // Ad Astra Planets: Mars-Moon
  'adastraplanets:phobos',
  'adastraplanets:deimos',

  // Ad Astra Planets: Jupiter
  'adastraplanets:jupiter',
  'adastraplanets:io',
  'adastraplanets:europa',
  'adastraplanets:ganymede',
  'adastraplanets:callisto',

  // Ad Astra Planets: Saturn
  'adastraplanets:saturn',
  'adastraplanets:titan',
  'adastraplanets:enceladus',
  'adastraplanets:rhea',
  'adastraplanets:iapetus',

  // Ad Astra Planets: Uranus
  'adastraplanets:uranus',
  'adastraplanets:miranda',
  'adastraplanets:titania',
  'adastraplanets:oberon',

  // Ad Astra Planets: Neptune
  'adastraplanets:neptune',
  'adastraplanets:triton',

  // Ad Astra Planets: Rest
  'adastraplanets:pluto',
  'adastraplanets:charon',
  'adastraplanets:eris',
  'adastraplanets:dysnomia',

  // Ad Astra Planets: Orbits
  'adastraplanets:phobos_orbit',
  'adastraplanets:deimos_orbit',
  'adastraplanets:jupiter_orbit',
  'adastraplanets:io_orbit',
  'adastraplanets:europa_orbit',
  'adastraplanets:ganymede_orbit',
  'adastraplanets:callisto_orbit',
  'adastraplanets:saturn_orbit',
  'adastraplanets:titan_orbit',
  'adastraplanets:enceladus_orbit',
  'adastraplanets:rhea_orbit',
  'adastraplanets:iapetus_orbit',
  'adastraplanets:uranus_orbit',
  'adastraplanets:miranda_orbit',
  'adastraplanets:titania_orbit',
  'adastraplanets:oberon_orbit',
  'adastraplanets:neptune_orbit',
  'adastraplanets:triton_orbit',
  'adastraplanets:pluto_orbit',
  'adastraplanets:charon_orbit',
  'adastraplanets:eris_orbit',
  'adastraplanets:dysnomia_orbit'
]

// Benötigte Rüstung (Teile, die nicht geprüft werden sollen, einfach entfernen)
// Benötigte Rüstung (Teile, die nicht geprüft werden sollen, einfach entfernen)
const REQUIRED_ARMOR = {
  head: 'ad_astra:space_helmet',
  chest: 'ad_astra:space_suit',
  legs: 'ad_astra:space_pants',
  feet: 'ad_astra:space_boots'
}

const CHECK_INTERVAL = 200 // 10 Sekunden (20 Ticks = 1 Sekunde)

// Liest die Dimensions-ID sauber aus, egal welches toString()-Format die Version liefert
function getDimensionId(player) {
  const str = String(player.level.dimension)
  const match = str.match(/([a-z0-9_.-]+:[a-z0-9_./-]+)\]?$/)
  return match ? match[1] : str
}

PlayerEvents.tick(event => {
  const player = event.player

  // Nur alle 10 Sekunden prüfen (spart Performance)
  if (player.tickCount % CHECK_INTERVAL !== 0) return

  // Creative/Spectator ausnehmen
  if (player.creative || player.spectator) return

  // Nur in den Ziel-Dimensionen
  if (!TARGET_DIMENSIONS.includes(getDimensionId(player))) return

  const hasArmor =
    player.headArmorItem.id === REQUIRED_ARMOR.head &&
    player.chestArmorItem.id === REQUIRED_ARMOR.chest &&
    player.legsArmorItem.id === REQUIRED_ARMOR.legs &&
    player.feetArmorItem.id === REQUIRED_ARMOR.feet

  if (!hasArmor) {
    // Boiling Blood: Dauer = Prüfintervall, damit es lückenlos läuft
    player.potionEffects.add('kubejs:boiling_blood', CHECK_INTERVAL, 0, false, true)
  }
})