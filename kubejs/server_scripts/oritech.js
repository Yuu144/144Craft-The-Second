ServerEvents.recipes(event => {
    // Bio Generator
    event.remove({ output: 'oritech:bio_generator_block' })
    event.shaped('oritech:bio_generator_block', [
        'PFP',
        'GCG',
        'MBM'
    ], {
        P: 'modern_industrialization:steel_large_plate',
        F: 'mekanism:advanced_control_circuit',
        G: '#c:gears/steel',
        C: 'oritech:flux_gate',
        M: 'oritech:magnetic_coil',
        B: 'mekanismgenerators:bio_generator'
    }).id('144craft2:oritech/bio_generator')

    // Fuel Generator
    event.remove({ output: 'oritech:fuel_generator_block' })
    event.shaped('oritech:fuel_generator_block', [
        'PSP',
        'GLG',
        'BSH'
    ], {
        P: 'modern_industrialization:steel_large_plate',
        S: 'mekanism:hdpe_sheet',
        G: '#c:gears/steel',
        L: 'oritech:enderic_lens',
        B: 'oritech:basic_generator_block',
        H: 'modern_industrialization:hv_diesel_generator'
    }).id('144craft2:oritech/fuel_generator')

    // Polymer Resin
    event.shaped('oritech:polymer_resin', [
        'SS',
        'SN'
    ], {
        S: '#minecraft:sand',
        N: 'tfmg:naphtha_bucket'
    }).id('144craft2:oritech/manual_resin_tfmg_naphtha')

    // Reinforced Carbon Sheet
    event.remove({ id: 'oritech:refinery/carbonsheet' })
    event.custom({
        type: 'modern_industrialization:mixer',
        eu: 32,
        duration: 240,
        item_inputs: [
            { item: 'oritech:carbon_fibre_strands', amount: 4 },
            { tag: 'kubejs:deathworm_chitin', amount: 2 }
        ],
        fluid_inputs: [
            { tag: 'c:naphtha', amount: 2000 }
        ],
        item_outputs: [
            { item: 'oritech:reinforced_carbon_sheet', amount: 4 }
        ]
    }).id('144craft2:oritech/reinforced_carbon_sheet')

    // Centrifuge
    event.remove({ id: 'oritech:crafting/centrifugealt' })
    event.replaceInput(
        { id: 'oritech:crafting/centrifuge' },
        'oritech:processing_unit',
        'modern_industrialization:electronic_circuit_board'
    )

    event.remove({ id: 'oritech:foundry/alloy/compat/mekanism/infused_alloy' })

    event.custom({
        "type": "oritech:particle_collision",
            "fluidInput": {
            "amount": 0,
            "fluid": "minecraft:empty"
        },
            "fluidOutputs": [],
            "ingredients": [
        {
            "tag": "allthecompressed:9x"
        },
        {
            "tag": "allthecompressed:9x"
        }
        ],
            "results": [
        {
            "count": 1,
            "id": "modern_industrialization:singularity"
        }
        ],
            "time": 100000

    }).id('144craft2:oritech/oritech/particle_collision/modern_industrialization/singularity')

    // Foundry Alloying Machine Recipe
    event.remove({ output: 'oritech:foundry_block' })
    event.shaped('oritech:foundry_block', [
        'EFE',
        'ABA',
        'CDC'
    ],{
        A: 'oritech:adamant_ingot',
        B: 'oritech:motor',
        C: 'modern_industrialization:electronic_circuit_board',
        D: 'oritech:processing_unit',
        E: 'mekanism:advanced_control_circuit',
        F: 'industrialforegoing:machine_frame_simple'
    }).id('144craft2:oritech/minecraft/shaped/oritech/foundry_block')

    event.remove({ output: 'oritech:lava_generator_block' })
    event.shaped('oritech:lava_generator_block', [
        'AAA',
        'ABA',
        'CDC'
    ],{
        A: '#c:ingots/electrum',
        B: 'oritech:carbon_fibre_strands',
        C: '#oritech:plating',
        D: 'oritech:basic_generator_block'
    }).id('144craft2:oritech/minecraft/shaped/oritech/lava_generator_block')

    event.remove({ output: 'oritech:basic_generator_block' })
    event.shaped('oritech:basic_generator_block', [
        'AAA',
        'ABA',
        'CDC'
    ],{
        A: '#c:ingots/nickel',
        B: 'oritech:carbon_fibre_strands',
        C: 'oritech:magnetic_coil',
        D: 'minecraft:furnace'
    }).id('144craft2:oritech/minecraft/shaped/oritech/basic_generator_block')

    // Motor
    event.remove({ output: 'oritech:motor' })
    event.shaped('oritech:motor', [
        'ACA',
        'BDB',
        'BCB'
    ],{
        A: '#c:ingots/nickel',
        B: '#c:ingots/steel',
        C: 'oritech:magnetic_coil',
        D: 'mekanism:steel_casing'
    }).id('144craft2:oritech/minecraft/shaped/oritech/motor')

    // Advanced Battery
    event.remove({ id: ' oritech:motor/advbattery' })
    event.shaped(' oritech:advanced_battery', [
        ' A ',
        'BCB',
        'BCB'
    ],{
        A: '#c:plates/electrum',
        B: '#c:plates/steel',
        C: 'oritech:energite_ingot'
    }).id('144craft2:oritech/minecraft/shaped/oritech/advanced_battery')
    
    // Processing Unit
    event.replaceInput({ id: 'oritech:assembler/processingunit' }, 'minecraft:redstone', 'modern_industrialization:diode')
    
    // Assembler
    event.remove({ id: 'oritech:crafting/assembler' })
    event.replaceInput({ id: 'oritech:crafting/assembleralt' }, 'minecraft:crafter', 'mekanism:advanced_control_circuit')

    // Adamant
    event.remove({ id: 'oritech:crafting/alloy/adamant' })
    event.shaped('oritech:adamant_ingot', ['aa ', 'bb '], {
        a: 'alltheores:enderium_ingot',
        b: '#c:gems/diamond'
    }).id('144craft2:oritech/minecraft/shaped/oritech/adamant_ingot')

    // Adamant Alloy
    event.remove({ id: 'oritech:foundry/alloy/adamant' })
    event.custom({
        type: 'oritech:foundry',
        time: 80,
        ingredients: [
            { tag: 'c:gems/diamond' },
            { item: 'alltheores:enderium_ingot' }
        ],
        results: [{ id: 'oritech:adamant_ingot', count: 1 }]
    }).id('144craft2:oritech/foundry/alloy/adamant')

    // Adamant Mixing
    event.remove({ id: 'oritech:mixing/compat/create/adamant' })
    event.custom({
        type: 'create:mixing',
        ingredients: [
            { tag: 'c:gems/diamond' },
            { item: 'alltheores:enderium_ingot' }
        ],
        results: [{ id: 'oritech:adamant_ingot' }],
        heat_requirement: 'heated'
    }).id('144craft2:oritech/mixing/create/adamant')

    // Adamant Dust Infusing
    event.remove({ id: 'oritech:compat/mekanism/infusing/adamant_dust' })
    event.custom({
        type: 'mekanism:metallurgic_infusing',
        item_input: { item: 'alltheores:enderium_ingot', count: 1 },
        chemical_input: { chemical: 'mekanism:diamond', amount: 10 },
        output: { id: 'oritech:adamant_dust', count: 1 },
        per_tick_usage: false
    }).id('144craft2:oritech/mekanism/infusing/adamant_dust')

    // Enderium
    event.custom({
        type: 'oritech:atomic_forge',
        ingredients: [
            { tag: 'c:ingots/lead' },
            { tag: 'c:ingots/platinum' },
            { item: 'minecraft:ender_pearl' }
        ],
        results: [{ id: 'alltheores:enderium_ingot', count: 2 }],
        time: 200
    }).id('144craft2:oritech/atomicforge/enderium_ingot')

    // Atomic Forge
    event.remove({ id: 'oritech:crafting/atomicforge' })
    event.shaped('oritech:atomic_forge_block', ['fsf', 'mcm', 'bxb'], {
        b: '#oritech:plating',
        c: 'oritech:enderic_compound',
        f: 'oritech:flux_gate',
        m: '#c:plates/plastic',
        s: 'oritech:duratium_ingot',
        x: 'industrialforegoing:machine_frame_simple'
    }).id('144craft2:oritech/minecraft/shaped/oritech/atomic_forge_block')

    // Heisenberg Compensator
    event.remove({ id: 'oritech:atomicforge/compensator' })
    event.custom({
        type: 'oritech:atomic_forge',
        ingredients: [
            { item: 'oritech:super_ai_chip' },
            { item: 'modern_industrialization:processing_unit' },
            { item: 'bigreactors:blutonium_ingot' }
        ],
        results: [{ id: 'oritech:heisenberg_compensator', count: 1 }]
    }).id('144craft2:oritech/atomicforge/heisenberg_compensator')
    event.remove({ id: 'oritech:atomicforge/compensatoralt' })
    event.custom({
        type: 'oritech:atomic_forge',
        ingredients: [
            { item: 'oritech:unholy_intelligence' },
            { item: 'modern_industrialization:processing_unit' },
            { item: 'bigreactors:blutonium_ingot' }
        ],
        results: [{ id: 'oritech:heisenberg_compensator', count: 1 }]
    }).id('144craft2:oritech/atomicforge/heisenberg_compensator_alt')

    // Oritech Cores
    event.replaceInput({ id: 'oritech:crafting/core1' }, 'minecraft:crafting_table', 'createmechanisms:wooden_mechanism')

    event.remove({ output: 'oritech:machine_core_2' })
    event.shaped('oritech:machine_core_2', ['PXP', 'GCG', 'PGP'], {
        P: '#c:plates/iron',
        G: '#c:gears/steel',
        X: 'oritech:machine_core_1',
        C: 'tfmg:steel_mechanism'
    }).id('144craft2:oritech/basic_machine_core')

    event.remove({ output: 'oritech:machine_core_3' })
    event.shaped('oritech:machine_core_3', ['SXS', 'FCF', 'SFS'], {
        S: 'oritech:reinforced_carbon_sheet',
        F: 'alltheores:enderium_gear',
        X: 'oritech:machine_core_2',
        C: 'create:precision_mechanism'
    }).id('144craft2:oritech/improved_machine_core')

    const cores = [
        { tier: 4, material: '#oritech:plating', center: 'oritech:enderic_compound' },
        { tier: 5, material: 'oritech:adamant_ingot', center: 'oritech:advanced_computing_engine' },
        { tier: 6, material: 'oritech:duratium_ingot', center: 'oritech:dubios_container' },
        { tier: 7, material: 'oritech:prometheum_ingot', center: 'oritech:superconductor' }
    ]
    cores.forEach(core => {
        const output = `oritech:machine_core_${core.tier}`
        event.remove({ output: output })
        event.shaped(output, ['SPS', 'SCS', 'SSS'], {
            S: core.material,
            P: `oritech:machine_core_${core.tier - 1}`,
            C: core.center
        }).id(`144craft2:oritech/machine_core_${core.tier}`)
    })

    event.remove({ output: 'oritech:energy_pipe' })
    event.remove({ output: 'oritech:framed_energy_pipe' })
    event.remove({ output: 'oritech:energy_pipe_duct_block' })
    event.replaceInput(
        { id: 'oritechthings:addon_block_capacitor_tier_2' },
        'oritech:energy_pipe',
        'mekanism:basic_universal_cable'
    )
    event.replaceInput(
        { id: 'oritech:crafting/charger' },
        'oritech:energy_pipe',
        'mekanism:basic_universal_cable'
    )
    event.replaceInput(
        { id: 'oritech:crafting/chargeralt' },
        'oritech:energy_pipe',
        'mekanism:basic_universal_cable'
    )
    event.replaceInput(
        { id: 'oritech:crafting/energyport' },
        'oritech:energy_pipe',
        'mekanism:basic_universal_cable'
    )
    
})
