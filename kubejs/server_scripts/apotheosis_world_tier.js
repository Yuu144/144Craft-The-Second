// Apotheosis Haven on first join
PlayerEvents.loggedIn(event => {
    const p = event.player
    if (p.persistentData.getBoolean('apothHaven')) return
    p.persistentData.putBoolean('apothHaven', true)
    event.server.runCommandSilent(`apoth set_world_tier ${p.username} haven`)
})
