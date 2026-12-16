const BB_ID = 'kubejs:boiling_blood'
const BB_INTERVAL = 40   // 2 Sekunden
const BB_MAX_HEARTS = 32 // Maximalschaden in Herzen

PlayerEvents.tick(event => {
  const player = event.player
  const data = player.persistentData

  // Effekt nicht aktiv: Zähler zurücksetzen
  if (!player.potionEffects.isActive(BB_ID)) {
    if (data.bbStep !== undefined) {
      data.remove('bbStep')
      data.remove('bbTimer')
    }
    return
  }

  if (player.creative || player.spectator) return

  // Timer hochzählen
  let timer = (data.getInt('bbTimer') || 0) + 1
  if (timer < BB_INTERVAL) {
    data.putInt('bbTimer', timer)
    return
  }
  data.putInt('bbTimer', 0)

  // Schaden: 1, 2, 4, 8, 16, 32 Herzen (maximal BB_MAX_HEARTS)
  const step = data.getInt('bbStep') || 0
  const hearts = Math.min(Math.pow(2, step), BB_MAX_HEARTS)
  const damage = hearts * 2 // 1 Herz = 2 HP

  data.putInt('bbStep', step + 1)

  // Boiling Blood Schaden, ignoriert Rüstung
  player.server.runCommandSilent(`damage ${player.username} ${damage} kubejs:boiling_blood`)
})

// Random Access Memory
ItemEvents.foodEaten('modern_industrialization:random_access_memory', event => {
  event.player.potionEffects.add('minecraft:nausea', 100)
  event.player.potionEffects.add('minecraft:poison', 20, 3) // Poison IV
})
