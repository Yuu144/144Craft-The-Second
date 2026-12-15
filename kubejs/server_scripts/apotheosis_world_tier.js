// Apotheosis world tier
const APOTH_TIERS = ['frontier', 'ascent', 'summit', 'pinnacle']

// Haven on first join, then highest unlocked tier
PlayerEvents.loggedIn(event => {
    const p = event.player
    const cmd = c => event.server.runCommandSilent(c)
    if (!p.persistentData.getBoolean('apothHaven')) {
        p.persistentData.putBoolean('apothHaven', true)
        cmd(`apoth set_world_tier ${p.username} haven`)
    }
    APOTH_TIERS.forEach(t => {
        cmd(`execute as ${p.username} if entity @s[advancements={apotheosis:progression/${t}=true}] run apoth set_world_tier @s ${t}`)
    })
})

// Set tier when unlocked
APOTH_TIERS.forEach(t => {
    PlayerEvents.advancement(`apotheosis:progression/${t}`, event => {
        event.server.runCommandSilent(`apoth set_world_tier ${event.player.username} ${t}`)
    })
})
