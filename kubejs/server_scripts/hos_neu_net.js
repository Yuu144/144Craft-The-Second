ServerEvents.recipes(event => {

    event.remove({ output: 'hostilenetworks:sim_chamber' })
    event.remove({ output: 'hostilenetworks:loot_fabricator' })

    // Simulation Chamber
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 48,
        duration: 200,
        item_inputs: [
            { item: 'minecraft:obsidian', amount: 4 },
            { item: 'industrialforegoing:machine_frame_advanced', amount: 1 },
            { item: 'cataclysm:cursium_ingot', amount: 1 },
            { tag: 'c:glass_panes', amount: 1 },
            { item: 'modern_industrialization:chromium_ingot', amount: 2 }
        ],
        item_outputs: [{ item: 'hostilenetworks:sim_chamber', amount: 1 }]
    }).id('144craft2:hos_neu_net/modern_industrialization/assembler/hostilenetworks/sim_chamber')

    // Loot Fabricator
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 48,
        duration: 200,
        item_inputs: [
            { item: 'minecraft:obsidian', amount: 4 },
            { item: 'kubejs:netherite_large_plate', amount: 1 },
            { item: 'industrialforegoing:machine_frame_advanced', amount: 1 },
            { item: 'ec_ad:raptor_talon', amount: 1 },
            { item: 'modern_industrialization:diamond_large_plate', amount: 2 }
        ],
        item_outputs: [{ item: 'hostilenetworks:loot_fabricator', amount: 1 }]
    }).id('144craft2:hos_neu_net/modern_industrialization/assembler/hostilenetworks/loot_fabricator')

    // Data Center
    event.remove({ id: 'hostilenetworks:data_center' })
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 48,
        duration: 200,
        item_inputs: [
            { item: 'modern_industrialization:digital_circuit', amount: 2 },
            { item: 'minecraft:nether_star', amount: 1 },
            { item: 'hostilenetworks:sim_chamber', amount: 1 },
            { item: 'hostilenetworks:loot_fabricator', amount: 1 },
            { tag: 'c:obsidians', amount: 4 }
        ],
        item_outputs: [{ item: 'hostilenetworks:data_center', amount: 1 }]
    }).id('144craft2:hos_neu_net/modern_industrialization/assembler/hostilenetworks/data_center')

    // Data Center IO Port
    event.remove({ id: 'hostilenetworks:data_center_io_port' })
    event.shaped('hostilenetworks:data_center_io_port', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'modern_industrialization:chromium_ingot',
        B: '#c:glass_blocks',
        C: 'minecraft:redstone_block'
    }).id('144craft2:hos_neu_net/minecraft/shaped/hostilenetworks/data_center_io_port')

    // Model Framework
    event.remove({ id: 'hostilenetworks:framework' })
    event.shaped('hostilenetworks:blank_data_model', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'modern_industrialization:chromium_ingot',
        B: 'create:precision_mechanism',
        C: '#c:dusts/redstone',
        D: 'minecraft:smooth_stone',
        E: '#c:ingots/gold'
    }).id('144craft2:hos_neu_net/minecraft/shaped/hostilenetworks/framework')

})