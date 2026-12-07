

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

// Raketen-Tier pro Planet
const PLANET_TIERS = {
  'ad_astra:moon': 1,
  'ad_astra:mars': 2,
  'adastraplanets:phobos': 2,
  'adastraplanets:deimos': 2,
  'ad_astra:venus': 3,
  'ad_astra:mercury': 4,
  'ad_astra:glacio': 4,
  'adastraplanets:jupiter': 5,
  'adastraplanets:io': 5,
  'adastraplanets:europa': 5,
  'adastraplanets:ganymede': 5,
  'adastraplanets:callisto': 5,
  'adastraplanets:saturn': 6,
  'adastraplanets:titan': 6,
  'adastraplanets:enceladus': 6,
  'adastraplanets:rhea': 6,
  'adastraplanets:iapetus': 6,
  'adastraplanets:uranus': 7,
  'adastraplanets:miranda': 7,
  'adastraplanets:titania': 7,
  'adastraplanets:oberon': 7,
  'adastraplanets:neptune': 8,
  'adastraplanets:triton': 8,
  'adastraplanets:pluto': 9,
  'adastraplanets:charon': 9,
  'adastraplanets:eris': 10,
  'adastraplanets:dysnomia': 10
}

// Benötigte Rüstung (Teile, die nicht geprüft werden sollen, einfach entfernen)
const REQUIRED_ARMOR_SETS = [
  {
    // Space Suit, bis Tier 4
    head: 'ad_astra:space_helmet',
    chest: 'ad_astra:space_suit',
    legs: 'ad_astra:space_pants',
    feet: 'ad_astra:space_boots',
    maxTier: 4
  },
  {
    // Netherite Space Suit, bis Tier 7
    head: 'ad_astra:netherite_space_helmet',
    chest: 'ad_astra:netherite_space_suit',
    legs: 'ad_astra:netherite_space_pants',
    feet: 'ad_astra:netherite_space_boots',
    maxTier: 7
  },
  {
    // Jet Suit, bis Tier 10
    head: 'ad_astra:jet_suit_helmet',
    chest: 'ad_astra:jet_suit',
    legs: 'ad_astra:jet_suit_pants',
    feet: 'ad_astra:jet_suit_boots',
    maxTier: 10
  },
  {
    // Ancient Suit, bis Tier 10
    head: 'adastraplanets:ancient_helmet',
    chest: 'adastraplanets:ancient_chestplate',
    legs: 'adastraplanets:ancient_leggings',
    feet: 'adastraplanets:ancient_boots',
    maxTier: 10
  }
  // weitere Sets hier anhängen, auch von anderen Mods
]

const CHECK_INTERVAL = 200 // 10 Sekunden (20 Ticks = 1 Sekunde)

// Liest die Dimensions-ID sauber aus, egal welches toString()-Format die Version liefert
function getDimensionId(player) {
  const str = String(player.level.dimension)
  const match = str.match(/([a-z0-9_.-]+:[a-z0-9_./-]+)\]?$/)
  return match ? match[1] : str
}

// Orbits sind Tier 1
function getPlanetTier(dimension) {
  if (dimension.endsWith('_orbit')) return 1
  return PLANET_TIERS[dimension] || 10
}

function hasValidArmor(player, dimension) {
  const tier = getPlanetTier(dimension)
  return REQUIRED_ARMOR_SETS.some(set =>
    tier <= set.maxTier &&
    player.headArmorItem.id === set.head &&
    player.chestArmorItem.id === set.chest &&
    player.legsArmorItem.id === set.legs &&
    player.feetArmorItem.id === set.feet
  )
}

PlayerEvents.tick(event => {
  const player = event.player

  // Nur alle 10 Sekunden prüfen (spart Performance)
  if (player.tickCount % CHECK_INTERVAL !== 0) return

  // Creative/Spectator ausnehmen
  if (player.creative || player.spectator) return

  // Nur in den Ziel-Dimensionen
  const dimension = getDimensionId(player)
  if (!TARGET_DIMENSIONS.includes(dimension)) return

  if (!hasValidArmor(player, dimension)) {
    player.potionEffects.add('kubejs:boiling_blood', CHECK_INTERVAL, 0, false, true)
  }
})