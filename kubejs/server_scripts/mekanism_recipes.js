ServerEvents.recipes(event => {

    event.remove({ output: 'mekanism:metallurgic_infuser' })
    event.remove({ output: 'mekanismgenerators:bio_generator' })
    event.remove({ output: 'mekanismgenerators:gas_burning_generator' })
    event.remove({ output: 'mekanism:electrolytic_core' })
    event.remove({ output: 'bfr:fusion_reactor_controller' })
    event.remove({ output: 'mekanism:digital_miner' })
    event.remove({ output: 'mekanism:steel_casing' })
    event.remove({ output: 'mekanismgenerators:fission_fuel_assembly' })
    event.remove({ output: 'mekanism:supercharged_coil' })
    event.remove({ output: 'mekanism:crusher' })
    event.remove({ output: 'mekanismgenerators:wind_generator' })
    event.remove({ output: 'mekanismgenerators:heat_generator' })
    //event.remove({ output: 'mekanism:heavy_water' })

    // Advanced Solar Generator
    event.remove({ id: 'mekanismgenerators:generator/advanced_solar' })
    event.shaped('mekanismgenerators:advanced_solar_generator', [
        'PAP',
        'PAP',
        'ICI'
    ], {
        A: '#mekanism:alloys/infused',
        C: 'mekanism:basic_control_circuit',
        I: '#c:ingots/iron',
        P: 'mekanismgenerators:solar_generator'
    }).id('mekanismgenerators:generator/advanced_solar')

    event.shaped('mekanism:metallurgic_infuser', [
        'AEA',
        'BDB',
        'ACA'
    ], {
        A: '#c:ingots/steel',
        B: 'modern_industrialization:carbon_dust',
        C: 'mekanism:steel_casing',
        D: 'create_sa:hydraulic_engine',
        E: 'tfmg:steel_casing'
    }).id('144craft2:mekanism_recipes/minecraft/shaped/mekanism/metallurgic_infuser')

    event.shaped('mekanismgenerators:heat_generator', [
        'AFA',
        'BDB',
        'CEC'
    ], {
        A: '#c:ingots/iron',
        B: '#minecraft:planks',
        C: '#c:ingots/copper',
        D: '#c:ingots/osmium',
        E: '#c:ingots/steel',
        F: 'mekanism:alloy_infused'
    }).id('144craft2:mekanism_recipes/minecraft/shaped/mekanismgenerators/heat_generator')

    event.shaped('mekanismgenerators:wind_generator', [
        'PAP',
        'EBE',
        'CDC'
    ], {
        A: '#c:ingots/osmium',
        B: 'mekanism:alloy_infused',
        C: 'mekanism:energy_tablet',
        D: 'mekanism:basic_control_circuit',
        E: 'tfmg:steel_casing',
        P: 'oritech:plastic_sheet'
    }).id('144craft2:mekanism_recipes/minecraft/shaped/mekanismgenerators/wind_generator')

    event.shaped('mekanismgenerators:bio_generator', [
        'ABA',
        'CDC',
        'EBE'
    ], {
        A: 'minecraft:redstone',
        B: 'mekanism:alloy_infused',
        C: '#c:fuels/bio',
        D: 'mekanism:basic_control_circuit',
        E: 'tfmg:steel_casing'
    }).id('144craft2:mekanism_recipes/minecraft/shaped/mekanismgenerators/bio_generator')

    event.shaped('mekanismgenerators:gas_burning_generator', [
        'AMA',
        'CDC',
        'EGE'
    ], {
        A: 'kubejs:osmium_curved_plate',
        C: 'mekanismgenerators:bio_generator',
        D: 'mekanism:electrolytic_core',
        E: 'mekanism:steel_casing',
        G: 'mekanism:advanced_control_circuit',
        M: 'modern_industrialization:large_motor'
    }).id('144craft2:mekanism_recipes/minecraft/shaped/mekanismgenerators/gas_burning_generator')

    event.custom({
        "type": "create:sequenced_assembly",
        "ingredient": {
            "item": "mekanism:alloy_reinforced"
        },
        "loops": 1,
        "results": [
            {
                "id": "mekanism:electrolytic_core"
            }
        ],
        "sequence": [
            {
                "type": "create:deploying",
                "ingredients": [
                    {
                        "item": "mekanism:alloy_reinforced"
                    },
                    {
                        "tag": "c:dusts/osmium"
                    }
                ],
                "results": [
                    {
                        "id": "mekanism:alloy_reinforced"
                    }
                ]
            },
            {
                "type": "create:deploying",
                "ingredients": [
                    {
                        "item": "mekanism:alloy_reinforced"
                    },
                    {
                        "tag": "c:dusts/iron"
                    }
                ],
                "results": [
                    {
                        "id": "mekanism:alloy_reinforced"
                    }
                ]
            },
            {
                "type": "create:deploying",
                "ingredients": [
                    {
                        "item": "mekanism:alloy_reinforced"
                    },
                    {
                        "tag": "c:dusts/gold"
                    }
                ],
                "results": [
                    {
                        "id": "mekanism:alloy_reinforced"
                    }
                ]
            }
        ],
        "transitional_item": {
            "id": "mekanism:alloy_reinforced"
        }

    }).id('144craft2:mekanism_recipes/create/sequenced_assembly/mekanism/electrolytic_core')

    // Electrolytic Core
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 32,
        duration: 200,
        item_inputs: [
            { item: 'mekanism:alloy_reinforced', amount: 2 },
            { tag: 'c:dusts/osmium', amount: 2 },
            { tag: 'c:dusts/iron', amount: 2 },
            { tag: 'c:dusts/gold', amount: 2 }
        ],
        item_outputs: [{ item: 'mekanism:electrolytic_core', amount: 2 }]
    }).id('144craft2:mekanism_recipes/modern_industrialization/assembler/mekanism/electrolytic_core')

    event.shaped('bfr:fusion_reactor_controller', [
        'ABA',
        'CDC',
        'CCC'
    ], {
        A: 'mekanism:ultimate_control_circuit',
        B: 'tfmg:circuit_board',
        C: 'bfr:fusion_reactor_frame',
        D: 'mekanism:ultimate_chemical_tank'
    }).id('144craft2:mekanism_recipes/minecraft/shaped/bfr/fusion_reactor_controller')

    event.shaped('mekanism:digital_miner', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'mekanism:elite_control_circuit',
        B: 'kubejs:larp_crystal',
        C: 'modern_industrialization:titanium_drill_head',
        D: 'mekanism:robit',
        E: 'cataclysm:lava_power_cell',
        F: 'allthecompressed:steel_block_1x'
    }).id('144craft2:mekanism_recipes/minecraft/shaped/mekanism/digital_miner')

    event.shaped('mekanism:crusher', [
        'ABA',
        'CDC',
        'EBE'
    ], {
        A: 'minecraft:redstone',
        B: 'mekanism:basic_control_circuit',
        C: 'create:crushing_wheel',
        D: 'tfmg:steel_casing',
        E: '#c:plates/electrum'
    }).id('144craft2:mekanism_recipes/minecraft/shaped/mekanism/crusher')

    event.custom({
        type: 'create:compacting',
        heatRequirement: 'heated',
        ingredients: [
            { tag: 'c:plates/steel' },
            { tag: 'c:plates/steel' },
            { tag: 'c:plates/steel' },
            { tag: 'c:plates/steel' },
            { tag: 'c:plates/steel' },
            { tag: 'c:plates/steel' },
            { tag: 'c:plates/osmium' },
            { tag: 'c:plates/osmium' },
            { tag: 'c:bolts/osmium' },
            { tag: 'c:bolts/osmium' },
            { tag: 'c:bolts/osmium' },
            { tag: 'c:bolts/osmium' },
            { item: 'minecraft:sand' },
            { item: 'minecraft:sand' },
            { item: 'minecraft:sand' },
            { item: 'minecraft:sand' }
        ],
        results: [
            { id: 'mekanism:steel_casing', count: 1 }
        ]
    }).id('144craft2:mekanism_recipes/create/compacting/mekanism/steel_casing')

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 8,
        duration: 100,
        item_inputs: [
            { tag: 'c:plates/steel', amount: 4 },
            { tag: 'c:plates/osmium', amount: 2 },
            { tag: 'c:bolts/osmium', amount: 4 },
            { item: 'mekanism:structural_glass', amount: 1 }
        ],
        item_outputs: [{ item: 'mekanism:steel_casing', amount: 2 }]
    }).id('144craft2:mekanism_recipes/modern_industrialization/assembler/mekanism/steel_casing')

    event.shaped('mekanismgenerators:fission_fuel_assembly', [
        'LPL',
        'GCG',
        'LPL'
    ], {
        L: 'alltheores:lead_plate',
        P: 'modern_industrialization:steel_large_plate',
        G: 'alltheores:steel_gear',
        C: 'modern_industrialization:steel_machine_casing_pipe'
    }).id('144craft2:mekanism_recipes/minecraft/shaped/mekanismgenerators/fission_fuel_assembly')

    event.custom({

        "type": "create:sequenced_assembly",
        "ingredient": {
            "item": "mekanism:laser"
        },
        "loops": 2,
        "results": [
            {
                "chance": 60.0,
                "id": "mekanism:supercharged_coil"
            },
            {
                "chance": 10.0,
                "id": "tfmg:coal_coke_dust"
            },
            {
                "chance": 10.0,
                "id": "mekanism:dust_coal"
            },
            {
                "chance": 10.0,
                "id": "mekanism:dust_sulfur"
            },
            {
                "chance": 5.0,
                "id": "simplemagnets:basic_demagnetization_coil"
            },
            {
                "chance": 5.0,
                "id": "modern_industrialization:superconductor_cable"
            }
        ],
        "sequence": [
            {
                "type": "create:deploying",
                "ingredients": [
                    {
                        "item": "mekanism:supercharged_coil"
                    },
                    {
                        "item": "modern_industrialization:superconductor_coil"
                    }
                ],
                "results": [
                    {
                        "id": "mekanism:supercharged_coil"
                    }
                ]
            },
            {
                "type": "create:deploying",
                "ingredients": [
                    {
                        "item": "mekanism:supercharged_coil"
                    },
                    {
                        "item": "mekanism:pellet_polonium"
                    }
                ],
                "results": [
                    {
                        "id": "mekanism:supercharged_coil"
                    }
                ]
            },
            {
                "type": "create:pressing",
                "ingredients": [
                    {
                        "item": "mekanism:supercharged_coil"
                    }
                ],
                "results": [
                    {
                        "id": "mekanism:supercharged_coil"
                    }
                ]
            },
            {
                "type": "create:filling", // NORTHSTAR-FIX: War davor northstar:engraving. Alternative suchen
                "ingredients": [
                    {
                        "item": "mekanism:supercharged_coil"
                    },
                    {
                        "type": "neoforge:single",
                        "amount": 750,
                        "fluid": "justdirethings:refined_t3_fluid_source"
                    }
                ],
                "results": [
                    {
                        "id": "mekanism:supercharged_coil"
                    }
                ]
            }
        ],
        "transitional_item": {
            "id": "mekanism:supercharged_coil"
        }
    }).id('144craft2:mekanism_recipes/create/sequenced_assembly/mekanism/supercharged_coil')

    // Heavy Water -> Deuterium / Oxygen
    event.remove({ id: 'mekanismgenerators:rotary/deuterium' })
    event.remove({ id: 'mekanismgenerators:separator/heavy_water' })
    event.custom({
        "type": "mekanism:separating",
        "energy_multiplier": 2,
        "input": { "amount": 2, "fluid": "modern_industrialization:high_pressure_heavy_water" },
        "left_chemical_output": { "amount": 2, "id": "mekanismgenerators:deuterium" },
        "right_chemical_output": { "amount": 1, "id": "mekanism:oxygen" }
    }).id('144craft2:mekanism_recipes/mekanism/separating/mekanismgenerators/deuterium')

    event.remove({ output: 'mekanism:pressurized_reaction_chamber' })
    event.shaped('mekanism:pressurized_reaction_chamber', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'mekanism:steel_casing',
        B: 'mekanism:advanced_control_circuit',
        C: 'modern_industrialization:stainless_steel_large_plate',
        D: 'modern_industrialization:annealed_copper_double_ingot',
        E: 'modern_industrialization:advanced_upgrade',
        F: 'modern_industrialization:electronic_circuit_board'
    }).id('144craft2:mekanism_recipes/minecraft/shaped/mekanism/pressurized_reaction_chamber')

    event.remove({ id: 'mekanism:upgrade/speed' })
    event.remove({ id: 'mekanism:upgrade/energy' })
    event.remove({ id: 'mekanism:upgrade/filter' })
    event.remove({ id: 'mekanism:upgrade/muffling' })
    event.remove({ id: 'mekanism:upgrade/chemical' })
    event.remove({ id: 'mekanism:upgrade/anchor' })
    event.remove({ mod: 'tfmg', output: 'tfmg:lithium_ingot' })

    event.custom({
        type: 'tfmg:casting',
        ingredients: [
            {
                type: 'neoforge:single',
                amount: 90,
                fluid: 'mekanism:lithium'
            }
        ],
        processing_time: 200,
        results: [
            { id: 'tfmg:lithium_ingot' }
        ]
    }).id('144craft2:mekanism_recipes/tfmg/casting/tfmg/lithium_ingot')

    event.shaped('tfmg:lithium_ingot', [
        'AAA',
        'AAA',
        'AAA'
    ], {
        A: 'tfmg:lithium_nugget'
    }).id('144craft2:mekanism_recipes/minecraft/shaped/tfmg/lithium_ingot')

    event.shaped('mekanism:upgrade_speed', [
        'CAC',
        'BBB',
        'CUC'
    ], {
        A: 'tfmg:lithium_charge',
        B: 'alltheores:aluminum_plate',
        C: 'mekanism:alloy_infused',
        U: 'modern_industrialization:steel_upgrade'
    }).id('144craft2:mekanism_recipes/minecraft/shaped/mekanism/upgrade_speed')

    event.shaped('mekanism:upgrade_energy', [
        'CAC',
        'BBB',
        'CUC'
    ], {
        A: 'tfmg:lithium_nugget',
        B: 'alltheores:gold_plate',
        C: 'mekanism:alloy_infused',
        U: 'modern_industrialization:steel_upgrade'
    }).id('144craft2:mekanism_recipes/minecraft/shaped/mekanism/upgrade_energy')

})
