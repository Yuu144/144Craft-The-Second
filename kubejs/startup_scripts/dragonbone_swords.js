ItemEvents.modification(event => {
    // Flamed dragonbone sword
    event.modify('iceandfire:dragonbone_sword_fire', item => {
        item.setAttackDamage(11)
    })

    // Iced dragonbone sword
    event.modify('iceandfire:dragonbone_sword_ice', item => {
        item.setAttackDamage(11)
    })

    // Lightning dragonbone sword
    event.modify('iceandfire:dragonbone_sword_lightning', item => {
        item.setAttackDamage(11)
    })
})
