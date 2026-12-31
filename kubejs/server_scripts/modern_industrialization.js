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
    event.remove({ id: 'modern_industrialization:electric_age/machine/electric_blast_furnace_asbl' })
    event.shaped('modern_industrialization:electric_blast_furnace', [
        'LCL',
        'CHC',
        'CFC'
    ], {
        L: 'cataclysm:lava_power_cell',
        C: 'modern_industrialization:cupronickel_wire_magnetic',
        H: 'modern_industrialization:basic_machine_hull',
        F: 'oritech:duratium_ingot'
    }).id('144craft2:modern_industrialization/shaped/electric_blast_furnace_asbl')


    // Electric Blast Furnace Assembler
    event.remove({ id: 'modern_industrialization:assembler_generated/electric_age/machine/electric_blast_furnace' })
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 8,
        duration: 200,
        item_inputs: [
            { item: 'modern_industrialization:cupronickel_wire_magnetic', amount: 5 },
            { item: 'cataclysm:lava_power_cell', amount: 2 },
            { item: 'modern_industrialization:basic_machine_hull', amount: 1 },
            { item: 'oritech:duratium_ingot', amount: 1 }
        ],
        item_outputs: [{ item: 'modern_industrialization:electric_blast_furnace', amount: 1 }]
    }).id('144craft2:modern_industrialization/assembler/electric_blast_furnace')

    // Analog Circuit
    event.remove({ id: 'modern_industrialization:electric_age/circuit/craft/lv_circuit_asbl' })
    event.remove({ id: 'modern_industrialization:assembler_generated/electric_age/circuit/craft/lv_circuit' })
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 8,
        duration: 200,
        item_inputs: [
            { item: 'modern_industrialization:inductor', amount: 1 },
            { item: 'modern_industrialization:copper_wire', amount: 2 },
            { item: 'cataclysm:black_steel_ingot', amount: 1 },
            { item: 'modern_industrialization:resistor', amount: 2 },
            { item: 'modern_industrialization:capacitor', amount: 2 },
            { item: 'modern_industrialization:analog_circuit_board', amount: 1 }
        ],
        item_outputs: [{ item: 'modern_industrialization:analog_circuit', amount: 1 }]
    }).id('144craft2:modern_industrialization/assembler/analog_circuit')

    // Electronic Circuit
    event.remove({ output: 'modern_industrialization:electronic_circuit', type: 'minecraft:crafting_shaped' })
    event.remove({ output: 'modern_industrialization:electronic_circuit', type: 'modern_industrialization:assembler' })
    event.custom({
        type: 'modern_industrialization:circuit_assembler',
        eu: 256,
        duration: 200,
        item_inputs: [
            { item: 'modern_industrialization:analog_circuit', amount: 4 },
            { item: 'oritech:advanced_computing_engine', amount: 1 },
            { item: 'modern_industrialization:transistor', amount: 1 },
            { item: 'modern_industrialization:electronic_circuit_board', amount: 1 },
            { item: 'modern_industrialization:diode', amount: 1 },
            { item: 'mekanism:alloy_reinforced', amount: 1 }
        ],
        item_outputs: [{ item: 'modern_industrialization:electronic_circuit', amount: 1 }]
    }).id('144craft2:modern_industrialization/circuit_assembler/electronic_circuit')

    // Digital Circuit
    event.remove({ output: 'modern_industrialization:digital_circuit', type: 'minecraft:crafting_shaped' })
    event.remove({ output: 'modern_industrialization:digital_circuit', type: 'modern_industrialization:assembler' })
    event.custom({
        type: 'modern_industrialization:circuit_assembler',
        eu: 512,
        duration: 200,
        item_inputs: [
            { item: 'modern_industrialization:electronic_circuit', amount: 4 },
            { item: 'modern_industrialization:or_gate', amount: 1 },
            { item: 'modern_industrialization:not_gate', amount: 2 },
            { item: 'modern_industrialization:and_gate', amount: 1 },
            { item: 'modern_industrialization:digital_circuit_board', amount: 1 },
            { item: 'oritech:super_ai_chip', amount: 1 }
        ],
        item_outputs: [{ item: 'modern_industrialization:digital_circuit', amount: 1 }]
    }).id('144craft2:modern_industrialization/circuit_assembler/digital_circuit')

    // Digital Circuit Board
    event.remove({ id: 'modern_industrialization:electric_age/circuit/assembler/digital_circuit_board' })
    event.custom({
        type: 'modern_industrialization:circuit_assembler',
        eu: 16,
        duration: 500,
        item_inputs: [
            { item: 'modern_industrialization:aluminum_cable', amount: 6 },
            { item: 'modern_industrialization:silicon_battery', amount: 1 },
            { item: 'modern_industrialization:electronic_circuit_board', amount: 1 },
            { item: 'modern_industrialization:stainless_steel_plate', amount: 4 },
            { item: 'mekanism:elite_control_circuit', amount: 1 }
        ],
        fluid_inputs: [{ fluid: 'modern_industrialization:polyethylene', amount: 750 }],
        item_outputs: [{ item: 'modern_industrialization:digital_circuit_board', amount: 1 }]
    }).id('144craft2:modern_industrialization/circuit_assembler/digital_circuit_board')

    // Quantum Circuit
    event.remove({ output: 'modern_industrialization:quantum_circuit', type: 'minecraft:crafting_shaped' })
    event.remove({ output: 'modern_industrialization:quantum_circuit', type: 'modern_industrialization:assembler' })
    event.custom({
        type: 'modern_industrialization:circuit_assembler',
        eu: 1024,
        duration: 200,
        item_inputs: [
            { item: 'modern_industrialization:processing_unit', amount: 4 },
            { item: 'modern_industrialization:cooling_cell', amount: 2 },
            { item: 'modern_industrialization:qubit', amount: 2 },
            { item: 'modern_industrialization:quantum_circuit_board', amount: 1 }
        ],
        item_outputs: [{ item: 'modern_industrialization:quantum_circuit', amount: 1 }]
    }).id('144craft2:modern_industrialization/circuit_assembler/quantum_circuit')

    // Quantum Circuit Board
    event.remove({ id: 'modern_industrialization:electric_age/circuit/assembler/quantum_circuit_board' })
    event.custom({
        type: 'modern_industrialization:circuit_assembler',
        eu: 1024,
        duration: 2000,
        item_inputs: [
            { item: 'modern_industrialization:superconductor_cable', amount: 12 },
            { item: 'modern_industrialization:plutonium_battery', amount: 2 },
            { item: 'modern_industrialization:processing_unit_board', amount: 1 },
            { tag: 'c:plates/iridium', amount: 6 }
        ],
        fluid_inputs: [{ fluid: 'modern_industrialization:helium_3', amount: 50 }],
        item_outputs: [{ item: 'modern_industrialization:quantum_circuit_board', amount: 1 }]
    }).id('144craft2:modern_industrialization/circuit_assembler/quantum_circuit_board')

    // Nuclear Rod Irradiator
    event.replaceInput({ id: 'yet_another_industrialization:craft/nuclear_rod_irradiator' }, 'modern_industrialization:plutonium_dust', '#c:dusts/plutonium')
    event.remove({ id: 'yet_another_industrialization:assembler/nuclear_rod_irradiator' })
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 8,
        duration: 200,
        item_inputs: [
            { tag: 'c:dusts/plutonium', amount: 2 },
            { item: 'modern_industrialization:processing_unit', amount: 2 },
            { item: 'modern_industrialization:highly_advanced_machine_hull', amount: 1 },
            { item: 'modern_industrialization:nuclear_alloy_large_plate', amount: 4 }
        ],
        item_outputs: [{ item: 'yet_another_industrialization:nuclear_rod_irradiator', amount: 1 }]
    }).id('144craft2:modern_industrialization/assembler/nuclear_rod_irradiator')

    // Plutonium Pellet
    event.replaceInput({ id: 'modern_industrialization:materials/plutonium/craft/nugget_from_ingot' }, 'modern_industrialization:plutonium_ingot', '#c:ingots/plutonium')
    event.replaceInput({ id: 'modern_industrialization:materials/plutonium/craft/block_from_ingot' }, 'modern_industrialization:plutonium_ingot', '#c:ingots/plutonium')

    // Advanced Motor
    event.remove({ id: 'modern_industrialization:electric_age/component/craft/advanced_motor_asbl' })
    event.shaped('modern_industrialization:advanced_motor', ['CWA', 'WMW', 'AWC'], {
        A: 'mekanism:alloy_reinforced',
        C: 'modern_industrialization:aluminum_cable',
        W: 'modern_industrialization:annealed_copper_wire',
        M: 'modern_industrialization:stainless_steel_rod_magnetic'
    }).id('144craft2:modern_industrialization/shaped/component/advanced_motor')
    event.remove({ id: 'modern_industrialization:assembler_generated/electric_age/component/craft/advanced_motor' })
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 8,
        duration: 200,
        item_inputs: [
            { item: 'modern_industrialization:stainless_steel_rod_magnetic', amount: 1 },
            { item: 'mekanism:alloy_reinforced', amount: 2 },
            { item: 'modern_industrialization:aluminum_cable', amount: 2 },
            { item: 'modern_industrialization:annealed_copper_wire', amount: 4 }
        ],
        item_outputs: [{ item: 'modern_industrialization:advanced_motor', amount: 1 }]
    }).id('144craft2:modern_industrialization/assembler/advanced_motor')

    // Advanced Pump
    event.remove({ id: 'modern_industrialization:electric_age/component/craft/advanced_pump' })
    event.shaped('modern_industrialization:advanced_pump', ['APA', 'RMR', 'BRB'], {
        A: 'oritech:adamant_ingot',
        P: '#modern_industrialization:fluid_pipes',
        R: 'modern_industrialization:stainless_steel_rotor',
        M: 'modern_industrialization:advanced_motor',
        B: 'modern_industrialization:stainless_steel_bolt'
    }).id('144craft2:modern_industrialization/shaped/component/advanced_pump')
    event.remove({ id: 'modern_industrialization:electric_age/component/assembler/advanced_pump' })
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 8,
        duration: 200,
        item_inputs: [
            { item: 'oritech:adamant_ingot', amount: 2 },
            { tag: 'modern_industrialization:fluid_pipes', amount: 1 },
            { item: 'modern_industrialization:stainless_steel_rotor', amount: 3 },
            { item: 'modern_industrialization:advanced_motor', amount: 1 }
        ],
        fluid_inputs: [{ fluid: 'modern_industrialization:soldering_alloy', amount: 200 }],
        item_outputs: [{ item: 'modern_industrialization:advanced_pump', amount: 1 }]
    }).id('144craft2:modern_industrialization/assembler/advanced_pump')

    // Processing Unit Board
    event.remove({ id: 'modern_industrialization:electric_age/circuit/assembler/processing_unit_board' })
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 32,
        duration: 1200,
        item_inputs: [
            { item: 'modern_industrialization:annealed_copper_cable', amount: 8 },
            { item: 'modern_industrialization:cadmium_battery', amount: 2 },
            { item: 'modern_industrialization:digital_circuit_board', amount: 1 },
            { tag: 'c:plates/platinum', amount: 4 },
            { item: 'oritech:flux_gate', amount: 2 }
        ],
        fluid_inputs: [{ fluid: 'modern_industrialization:polyvinyl_chloride', amount: 1500 }],
        item_outputs: [{ item: 'modern_industrialization:processing_unit_board', amount: 1 }]
    }).id('144craft2:modern_industrialization/assembler/processing_unit_board')

    // Oritech Small Plutonium Dust
    event.replaceInput({ id: 'oritech:plutonium_dustblockinv' }, '#c:dusts/plutonium', 'oritech:plutonium_dust')

    // Nuke
    event.remove({ id: 'modern_industrialization:materials/assembler/nuke' })
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 32,
        duration: 600,
        item_inputs: [
            { item: 'modern_industrialization:industrial_tnt', amount: 6 },
            { tag: 'c:ingots/plutonium', amount: 4 },
            { item: 'modern_industrialization:processing_unit', amount: 2 },
            { item: 'modern_industrialization:nuclear_alloy_plate', amount: 4 }
        ],
        fluid_inputs: [
            { fluid: 'modern_industrialization:tritium', amount: 50 },
            { fluid: 'modern_industrialization:deuterium', amount: 100 }
        ],
        item_outputs: [{ item: 'modern_industrialization:nuke', amount: 2 }]
    }).id('144craft2:modern_industrialization/assembler/nuke')

    // Demon Core
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 8,
        duration: 200,
        item_inputs: [
            { item: 'mekanism:pellet_plutonium', amount: 9 },
            { item: 'yet_another_industrialization:beryllium_large_plate', amount: 8 }
        ],
        item_outputs: [{ item: 'yet_another_industrialization:demon_core', amount: 1 }]
    }).id('144craft2:modern_industrialization/assembler/demon_core')
})

ServerEvents.tags('item', event => {
    // Plutonium: MI and Mekanism only
    event.remove('c:ingots/plutonium', 'bigreactors:blutonium_ingot')
    event.remove('c:dusts/plutonium', 'oritech:plutonium_dust')
    event.add('c:dusts/plutonium', 'mekanism:pellet_plutonium')
    event.add('c:ingots/plutonium', 'mekanism:pellet_plutonium')
})
