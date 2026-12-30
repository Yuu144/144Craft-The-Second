ServerEvents.recipes(event => {
    // Nasa Workbench
    event.remove({ id: 'ad_astra:nasa_workbench' })
    event.shaped('ad_astra:nasa_workbench', ['|E|', 'ACA', '#B#'], {
        '|': 'oritech:flux_gate',
        '#': '#ad_astra:steel_blocks',
        E: 'industrialforegoing:machine_frame_simple',
        B: 'oritech:advanced_computing_engine',
        A: 'modern_industrialization:robot_arm',
        C: 'tfmg:lithium_charge'
    }).id('144craft2:ad_astra/nasa_workbench')

    event.remove({ id: 'ad_astra:oxygen_loader' })
    event.shaped('ad_astra:oxygen_loader', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'modern_industrialization:stainless_steel_large_plate',
        B: 'ad_astra:fan',
        C: 'ad_astra:gas_tank',
        D: 'modern_industrialization:annealed_copper_wire',
        E: 'createmechanisms:fluid_mechanism'
    }).id('144craft2:ad_astra/minecraft/shaped/ad_astra/oxygen_loader')

    event.remove({ id: 'ad_astra:steel_engine' })
    event.shaped('ad_astra:steel_engine', [
        'AEA',
        'BCB',
        'EDE'
    ], {
        A: 'kubejs:teflon_powder',
        B: 'oritech:reinforced_carbon_sheet',
        C: 'ad_astra:engine_frame',
        D: 'ad_astra:fan',
        E: 'modern_industrialization:steel_large_plate'
    }).id('144craft2:ad_astra/minecraft/shaped/ad_astra/steel_engine')

    event.remove({ id: 'ad_astra:rocket_fin' })
    event.shaped('4x ad_astra:rocket_fin', [
        'BAB',
        'AAA',
        'A A'
    ], {
        B: 'kubejs:teflon_powder',
        A: 'modern_industrialization:steel_large_plate'
    }).id('144craft2:ad_astra/minecraft/shaped/ad_astra/rocket_fin')

    event.remove({ id: 'ad_astra:steel_tank' })
    event.shaped('ad_astra:steel_tank', [
        'ADE',
        'ABC',
        'ADE'
    ], {
        E: 'kubejs:teflon_powder',
        B: 'ad_astra:gas_tank',
        C: 'modern_industrialization:cadmium_rod',
        D: 'modern_industrialization:stainless_steel_plate',
        A: 'modern_industrialization:steel_large_plate'
    }).id('144craft2:ad_astra/minecraft/shaped/ad_astra/steel_tank')

    event.remove({ id: 'ad_astra:rocket_nose_cone' })
    event.shaped('ad_astra:rocket_nose_cone', [
        ' A ',
        'BCB',
        'BCB'
    ], {
        A: 'minecraft:lightning_rod',
        B: 'oritech:reinforced_carbon_sheet',
        C: 'modern_industrialization:steel_large_plate'
    }).id('144craft2:ad_astra/minecraft/shaped/ad_astra/rocket_nose_cone')

    event.remove({ id: 'ad_astra:engine_frame' })
    event.shaped('ad_astra:engine_frame', [
        'AAA',
        'CBC',
        'AAA'
    ], {
        A: 'modern_industrialization:chromium_plate',
        B: 'modern_industrialization:electronic_circuit',
        C: 'modern_industrialization:stainless_steel_plate'
    }).id('144craft2:ad_astra/minecraft/shaped/ad_astra/engine_frame')

    // Desh tank
    event.remove({ id: 'ad_astra:desh_tank' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 400,
        item_inputs: [
            { tag: 'ad_astra:desh_plates', amount: 5 },
            { item: 'ad_astra:steel_tank', amount: 1 },
            { tag: 'c:rods/steel', amount: 1 },
            { item: 'modern_industrialization:advanced_motor', amount: 2 }
        ],
        item_outputs: [{ item: 'ad_astra:desh_tank', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/desh_tank')

    // Desh engine
    event.remove({ id: 'ad_astra:desh_engine' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 400,
        item_inputs: [
            { tag: 'ad_astra:desh_plates', amount: 5 },
            { item: 'ad_astra:steel_engine', amount: 1 },
            { item: 'ad_astra:fan', amount: 1 },
            { item: 'bigreactors:reinforced_turbinecasing', amount: 2 }
        ],
        item_outputs: [{ item: 'ad_astra:desh_engine', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/desh_engine')

    // Ostrum tank
    event.remove({ id: 'ad_astra:ostrum_tank' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 400,
        item_inputs: [
            { tag: 'ad_astra:ostrum_plates', amount: 5 },
            { item: 'ad_astra:desh_tank', amount: 1 },
            { tag: 'c:rods/steel', amount: 1 }
        ],
        item_outputs: [{ item: 'ad_astra:ostrum_tank', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/ostrum_tank')

    // Ostrum engine
    event.remove({ id: 'ad_astra:ostrum_engine' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 400,
        item_inputs: [
            { tag: 'ad_astra:ostrum_plates', amount: 5 },
            { item: 'ad_astra:desh_engine', amount: 1 },
            { item: 'ad_astra:fan', amount: 1 }
        ],
        item_outputs: [{ item: 'ad_astra:ostrum_engine', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/ostrum_engine')

    // Calorite tank
    event.remove({ id: 'ad_astra:calorite_tank' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 70,
        duration: 400,
        item_inputs: [
            { tag: 'ad_astra:calorite_plates', amount: 5 },
            { item: 'ad_astra:ostrum_tank', amount: 1 },
            { item: 'mekanism:hdpe_rod', amount: 1 }
        ],
        item_outputs: [{ item: 'ad_astra:calorite_tank', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/calorite_tank')

    // Calorite engine
    event.remove({ id: 'ad_astra:calorite_engine' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 70,
        duration: 400,
        item_inputs: [
            { tag: 'ad_astra:calorite_plates', amount: 5 },
            { item: 'ad_astra:ostrum_engine', amount: 1 },
            { item: 'ad_astra:fan', amount: 1 },
            { item: 'modern_industrialization:processing_unit', amount: 1 }
        ],
        item_outputs: [{ item: 'ad_astra:calorite_engine', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/calorite_engine')

    // Space suit
    event.remove({ id: 'ad_astra:space_helmet' })
    event.remove({ id: 'ad_astra:space_suit' })
    event.remove({ id: 'ad_astra:space_pants' })
    event.remove({ id: 'ad_astra:space_boots' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 48,
        duration: 300,
        item_inputs: [
            { item: 'oritech:reinforced_carbon_sheet', amount: 4 },
            { item: 'modern_industrialization:silicon_plate', amount: 2 },
            { item: 'alltheores:gold_dust', amount: 2 },
            { item: 'minecraft:glass_pane', amount: 2 }
        ],
        item_outputs: [{ item: 'ad_astra:space_helmet', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/space_helmet')

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 48,
        duration: 300,
        item_inputs: [
            { item: 'oritech:reinforced_carbon_sheet', amount: 6 },
            { item: 'modern_industrialization:silicon_plate', amount: 4 },
            { item: 'alltheores:gold_dust', amount: 2 },
            { item: 'ad_astra:gas_tank', amount: 2 },
            { item: 'ad_astra:oxygen_gear', amount: 1 },
            { item: 'modern_industrialization:electronic_circuit', amount: 1 }
        ],
        item_outputs: [{ item: 'ad_astra:space_suit', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/space_suit')

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 48,
        duration: 300,
        item_inputs: [
            { item: 'oritech:reinforced_carbon_sheet', amount: 5 },
            { item: 'modern_industrialization:silicon_plate', amount: 3 },
            { item: 'alltheores:gold_dust', amount: 2 },
            { item: 'oritech:exo_leggings', amount: 1 }
        ],
        item_outputs: [{ item: 'ad_astra:space_pants', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/space_pants')

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 48,
        duration: 300,
        item_inputs: [
            { item: 'oritech:reinforced_carbon_sheet', amount: 4 },
            { item: 'modern_industrialization:silicon_plate', amount: 2 },
            { item: 'alltheores:gold_dust', amount: 2 },
            { item: 'oritech:exo_boots', amount: 1 }
        ],
        item_outputs: [{ item: 'ad_astra:space_boots', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/space_boots')

    // Netherite space suit
    event.remove({ id: 'ad_astra:netherite_space_helmet' })
    event.remove({ id: 'ad_astra:netherite_space_suit' })
    event.remove({ id: 'ad_astra:netherite_space_pants' })
    event.remove({ id: 'ad_astra:netherite_space_boots' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 300,
        item_inputs: [
            { item: 'ad_astra:space_helmet', amount: 1 },
            { item: 'kubejs:netherite_large_plate', amount: 2 },
            { item: 'modern_industrialization:tungsten_dust', amount: 2 },
            { item: 'minecraft:glass_pane', amount: 2 }
        ],
        item_outputs: [{ item: 'ad_astra:netherite_space_helmet', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/netherite_space_helmet')

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 300,
        item_inputs: [
            { item: 'ad_astra:space_suit', amount: 1 },
            { item: 'kubejs:netherite_large_plate', amount: 2 },
            { item: 'modern_industrialization:tungsten_dust', amount: 2 },
            { item: 'ad_astra:gas_tank', amount: 2 },
            { item: 'modern_industrialization:digital_circuit', amount: 1 }
        ],
        item_outputs: [{ item: 'ad_astra:netherite_space_suit', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/netherite_space_suit')

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 300,
        item_inputs: [
            { item: 'ad_astra:space_pants', amount: 1 },
            { item: 'kubejs:netherite_large_plate', amount: 2 },
            { item: 'modern_industrialization:tungsten_dust', amount: 2 }
        ],
        item_outputs: [{ item: 'ad_astra:netherite_space_pants', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/netherite_space_pants')

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 300,
        item_inputs: [
            { item: 'ad_astra:space_boots', amount: 1 },
            { item: 'kubejs:netherite_large_plate', amount: 2 },
            { item: 'modern_industrialization:tungsten_dust', amount: 2 }
        ],
        item_outputs: [{ item: 'ad_astra:netherite_space_boots', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/netherite_space_boots')

    // Ancient Blocks
    event.remove({ output: 'adastraplanets:ancient_bricks' })
    event.remove({ output: 'adastraplanets:cracked_ancient_bricks' })
    event.remove({ output: 'adastraplanets:ancient_pillar' })
    event.remove({ output: 'adastraplanets:ancient_brick_wall' })
    event.remove({ output: 'adastraplanets:ancient_brick_slab' })
    event.remove({ output: 'adastraplanets:ancient_brick_stairs' })

    // lining armor
    const liners = [
        { name: 'hood', piece: 'helmet' },
        { name: 'vest', piece: 'chestplate' },
        { name: 'leggings', piece: 'leggings' },
        { name: 'boots', piece: 'boots' }
    ]
    const linerSheets = [
        'tfmg:rubber_sheet',
        'mekanism:hdpe_sheet',
        'minecraft:dirt',
        'minecraft:stone',
        'minecraft:ender_pearl'
    ]

    for (let tier = 1; tier <= 5; tier++) {
        liners.forEach(l => {
            const name = l.name, piece = l.piece
            const liner = `adastraplanets:liner_${name}_${tier}`
            const input = tier === 1 ? `toughasnails:wool_${piece}` : `adastraplanets:liner_${name}_${tier - 1}`

            event.remove({ id: liner })
            event.custom({
                'type': 'create:sequenced_assembly',
                'ingredient': { 'item': input },
                'loops': 1,
                'results': [{ 'id': liner }],
                'sequence': [
                    {
                        'type': 'create:deploying',
                        'ingredients': [{ 'item': input }, { 'item': linerSheets[tier - 1] }],
                        'results': [{ 'id': input }]
                    },
                    {
                        'type': 'create:pressing',
                        'ingredients': [{ 'item': input }],
                        'results': [{ 'id': input }]
                    },
                    {
                        'type': 'create:pressing',
                        'ingredients': [{ 'item': input }],
                        'results': [{ 'id': input }]
                    }
                ],
                'transitional_item': { 'id': input }
            }).id(`144craft2:adastra/create/sequenced_assembly/adastra/liner_${name}_${tier}`)
        })
    }
})
