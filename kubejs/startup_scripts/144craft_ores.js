StartupEvents.registry('item', event => {
  event.create('144_ium')
    .displayName('144-Ium')
    .maxStackSize(64)

  event.create('13_ium')
    .displayName('13-Ium')
    .maxStackSize(64)

  event.create('larp_crystal')
    .displayName('Larp Crystal')
    .maxStackSize(13)

  event.create('teflon_powder')
    .displayName('PTFE / Teflon Powder')
    .maxStackSize(64)

  event.create('ancient_powershard_delta')
    .displayName('Ancient Powershard Delta')
    .maxStackSize(64)

  event.create('ancient_powershard_alpha')
    .displayName('Ancient Powershard Alpha')
    .maxStackSize(64)

  event.create('ancient_powershard_epsilon')
    .displayName('Ancient Powershard Epsilon')
    .maxStackSize(64)

  event.create('ancient_powershard_theta')
    .displayName('Ancient Powershard Theta')
    .maxStackSize(64)
})

// Random Access Memory essbar, Sättigung 2 * 64 * 2 = 256
ItemEvents.modification(event => {
  event.modify('modern_industrialization:random_access_memory', item => {
    item.setFood(2, 64)
  })
})

StartupEvents.registry('block', event => {
  event.create('144_ium_ore')
    .displayName('144-Ium Ore')
    .stoneSoundType()
    .hardness(3.0)
    .resistance(3.0)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
    .item(item => {
      item.displayName('144-Ium Ore')
  })

  event.create('13_ium_ore')
    .displayName('13-Ium Ore')
    .stoneSoundType()
    .hardness(3.0)
    .resistance(3.0)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
    .item(item => {
      item.displayName('13-Ium Ore')
    })

  event.create('larpium_ore')
    .displayName('Larpium Ore')
    .stoneSoundType()
    .hardness(3.0)
    .resistance(3.0)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
    .item(item => {
      item.displayName('Larpium Ore')
    })
})

StartupEvents.registry('fluid', event => {

    event.create('ctl', 'thin').tint(0x000000).displayName('CTL').noBlock()

    // liquid plutonium
    event.create('liquid_plutonium', 'thin').tint(0x1F8A70).displayName('Liquid Plutonium').noBlock()

    // Uranium Plasma
    event.create('uranium_plasma', 'thin')
        .stillTexture('modern_industrialization:fluid/helium_plasma_still')
        .flowingTexture('modern_industrialization:fluid/helium_plasma_still')
        .tint(0xB6FF7A)
        .displayName('Uranium Plasma')
        .noBlock()

})

StartupEvents.registry('mob_effect', event => {
  event.create('boiling_blood')
    .color(0x8B0000)   // dunkelrot
    .harmful()
})
