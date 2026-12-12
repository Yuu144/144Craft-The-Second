ServerEvents.recipes(event => {
    // Capacitor
    const capacitorRecipe = 'modern_industrialization:electric_age/component/craft/capacitor'
    event.remove({ id: capacitorRecipe })
    event.shaped('modern_industrialization:capacitor', [
        ' P ',
        'WSW',
        ' A '
    ], {
        P: '#c:plates/electrum',
        W: 'modern_industrialization:copper_wire',
        S: 'modern_industrialization:rubber_sheet',
        A: 'mekanism:alloy_infused'
    }).id(capacitorRecipe)

    // Resistor
    const resistorRecipe = 'modern_industrialization:electric_age/component/craft/resistor'
    event.remove({ id: resistorRecipe })
    event.shaped('3x modern_industrialization:resistor', [
        ' P ',
        'FCF',
        ' A '
    ], {
        P: 'minecraft:paper',
        F: 'modern_industrialization:copper_fine_wire',
        C: '#c:dusts/coal',
        A: 'mekanism:alloy_infused'
    }).id(resistorRecipe)

    // Conveyor
    event.replaceInput(
        { output: 'modern_industrialization:conveyor' },
        'modern_industrialization:tin_cable',
        'modern_industrialization:electrum_cable'
    )

    // Electric Mixer
    event.remove({ id: 'modern_industrialization:electric_age/machine/mixer_asbl' })

    // Machines that use steam
    event.remove({ output: 'extended_industrialization:steel_alloy_smelter' })
    event.remove({ type: 'extended_industrialization:steel_alloy_smelter' })

    // Forge Hammer
    event.remove({ id: 'modern_industrialization:forge_hammer' })
    event.remove({ id: 'modern_industrialization:vanilla_recipes/steel_forge_hammer_asbl' })

    event.custom({
        type: 'create:compacting',
        ingredients: [
            { item: 'minecraft:diamond' },
            { item: 'minecraft:diamond' },
            { item: 'minecraft:diamond' },
            { item: 'minecraft:diamond' },
            { item: 'modern_industrialization:iron_large_plate' },
            { item: 'modern_industrialization:iron_large_plate' },
            { item: 'minecraft:iron_block' },
            { item: 'minecraft:iron_block' },
            { item: 'minecraft:iron_block' }
        ],
        results: [
            { id: 'modern_industrialization:forge_hammer', count: 1 }
        ]
    }).id('144craft2:modern_industrialization/create/compacting/modern_industrialization/forge_hammer')

    event.remove({ id: 'modern_industrialization:electric_age/component/implosion_compressor/singularity' })

    event.remove({ id: 'modern_industrialization:materials/coal/forge_hammer/ore_to_dust_with_tool' })
    event.custom({
        type: 'modern_industrialization:forge_hammer',
        damage: 50,
        ingredient: { tag: 'c:ores/coal' },
        result: { count: 4, id: 'minecraft:coal' }
    }).id('modern_industrialization:materials/coal/forge_hammer/ore_to_dust_with_tool')

    event.remove({ id: 'modern_industrialization:materials/coal/forge_hammer/crushed_dust_to_dust_with_tool' })
    event.custom({
        type: 'modern_industrialization:forge_hammer',
        count: 3,
        damage: 30,
        ingredient: { item: 'modern_industrialization:coal_crushed_dust' },
        result: { count: 4, id: 'minecraft:coal' }
    }).id('modern_industrialization:materials/coal/forge_hammer/crushed_dust_to_dust_with_tool')

    event.remove({ id: 'modern_industrialization:materials/coal/macerator/gem' })

    event.remove({ id: 'modern_industrialization:materials/coal/macerator/crushed_dust' })
    event.custom({
        type: 'modern_industrialization:macerator',
        duration: 50,
        eu: 2,
        item_inputs: [{ amount: 1, item: 'modern_industrialization:coal_crushed_dust' }],
        item_outputs: [{ amount: 2, item: 'minecraft:coal' }]
    }).id('modern_industrialization:materials/coal/macerator/crushed_dust')
    event.remove({ id: 'create:kjs/mekanism_dust_coal_mekanism_dust_coal' })

    event.custom({
        type: "create:crushing",
        ingredients: [
            {
                item: "minecraft:coal"
            }
        ],
        processing_time: 150,
        results: [
            {
                id: "mekanism:dust_coal"
            },
            {
                chance: 0.5,
                id: "mekanism:dust_coal"
            },
            {
                chance: 0.5,
                id: "modern_industrialization:carbon_dust"
            },
        ]
    }).id('144craft2:modern_industrialization/create/crushing/mekanism/dust_coal')

    // Bronze Ingot
    event.remove({ id: 'modern_industrialization:alloy/mixer/bronze/dust' })
    event.remove({ id: 'modern_industrialization:alloy/mixer/bronze/tiny_dust' })
    event.remove({ id: 'modern_industrialization:materials/bronze_tiny_dust' })
    event.custom({
        "type": "create:crushing",
        "ingredients": [
            {
            "item": "minecraft:dripstone_block"
            }
        ],
        "results": [
            {
            "id": "modern_industrialization:manganese_dust"
            },
            {
            "id": "modern_industrialization:manganese_dust",
            "chance": 0.5
            }
        ]
    }).id('144craft2:create/crushing/dripstone_to_manganese_dust')

    event.custom({
        type: "mekanism:crushing",
        input: {
            count: 1,
            item: "minecraft:dripstone_block"
        },
        output: {
            count: 2,
            id: "modern_industrialization:manganese_dust"
        },
        per_tick_usage: false
    }).id('144craft2:mekanism/crushing/dripstone_to_manganese_dust')
    

    // Nano Items
    event.remove({ id: 'extended_industrialization:nano_quantum_saber' })
    event.remove({ id: 'extended_industrialization:nano_saber' })
    event.remove({ id: 'extended_industrialization:nano_helmet' })
    event.remove({ id: 'extended_industrialization:nano_chestplate' })
    event.remove({ id: 'extended_industrialization:nano_leggings' })
    event.remove({ id: 'extended_industrialization:nano_boots' })
    event.remove({ id: 'extended_industrialization:nano_quantum_helmet' })
    event.remove({ id: 'extended_industrialization:nano_quantum_chestplate' })
    event.remove({ id: 'extended_industrialization:nano_quantum_leggings' })
    event.remove({ id: 'extended_industrialization:nano_quantum_boots' })
    event.remove({ id: 'modern_industrialization:quantum_helmet' })
    event.remove({ id: 'modern_industrialization:quantum_chestplate' })
    event.remove({ id: 'modern_industrialization:quantum_leggings' })
    event.remove({ id: 'modern_industrialization:quantum_boots' })
    event.remove({ id: 'modern_industrialization:quantum_sword' })

    event.remove({ id: 'modern_industrialization:steam_age/fireclay/coke_oven' })
    event.remove({ id: 'modern_industrialization:steam_age/fireclay/packer/coke_oven' })
    event.shaped('modern_industrialization:coke_oven', [
        'ABA',
        'ACA',
        'AAA'
    ], {
        A: 'minecraft:bricks',
        B: 'create:precision_mechanism',
        C: 'modern_industrialization:bronze_furnace'
    }).id('144craft2:modern_industrialization/coke_oven')

    event.remove({ id: 'modern_industrialization:materials/chemical_reactor/manganese_sulfuric_solution' })
event.remove({ id: 'modern_industrialization:materials/centrifuge/manganese_crushed_dust' })
    event.custom({
        type: 'modern_industrialization:centrifuge',
        duration: 100,
        eu: 38,
        item_inputs: [{ amount: 1, item: 'minecraft:dripstone_block' }],
        item_outputs: [{ amount: 3, item: 'modern_industrialization:manganese_dust' }]
    }).id('144craft2:modern_industrialization/centrifuge/manganese_dust')

    event.custom({
        type: "modern_industrialization:chemical_reactor",
        duration: 400,
        eu: 48,
        item_inputs: [
            {
                amount: 4,
                item: "modern_industrialization:manganese_dust"
            }
        ],
        fluid_inputs: [
            {
                fluid: "modern_industrialization:sulfuric_acid",
                amount: 9000
            }
        ],
        fluid_outputs: [
            {
                fluid: "modern_industrialization:manganese_sulfuric_solution",
                amount: 9000
            }
        ]
    }).id('144craft2:modern_industrialization/chemical_reactor/modern_industrialization/manganese_sulfuric_solution')

    // Electric Blast Furnace
    event.replaceInput({ id: 'modern_industrialization:electric_age/machine/electric_blast_furnace_asbl' }, 'minecraft:blast_furnace', 'oritech:duratium_ingot')


    // Electric Blast Furnace Assembler
    event.remove({ id: 'modern_industrialization:assembler_generated/electric_age/machine/electric_blast_furnace' })
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 8,
        duration: 200,
        item_inputs: [
            { item: 'modern_industrialization:cupronickel_wire_magnetic', amount: 7 },
            { item: 'modern_industrialization:basic_machine_hull', amount: 1 },
            { item: 'oritech:duratium_ingot', amount: 1 }
        ],
        item_outputs: [{ item: 'modern_industrialization:electric_blast_furnace', amount: 1 }]
    }).id('144craft2:modern_industrialization/assembler/electric_blast_furnace')

    // Electronic Circuit
    event.remove({ id: 'modern_industrialization:electric_age/circuit/craft/electronic_circuit_asbl' })
    event.shaped('modern_industrialization:electronic_circuit', ['cec', 'tbd', 'crc'], {
        c: 'modern_industrialization:analog_circuit',
        e: 'oritech:advanced_computing_engine',
        t: 'modern_industrialization:transistor',
        b: 'modern_industrialization:electronic_circuit_board',
        d: 'modern_industrialization:diode',
        r: 'mekanism:alloy_reinforced'
    }).id('144craft2:modern_industrialization/electric_age/circuit/craft/electronic_circuit_asbl')
})
