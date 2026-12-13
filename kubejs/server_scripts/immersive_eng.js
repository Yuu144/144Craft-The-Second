ServerEvents.recipes(event => {
    // *INDUSTRIAL FOREGOING (ICH HASSE DICH PAUL), (GET A JOB), (BITCH ASS)

    event.remove({ output: 'industrialforegoing:machine_frame_pity' })
    event.remove({ output: 'industrialforegoing:dissolution_chamber' })
    event.remove({ output: 'industrialforegoing:ore_laser_base' })
    event.remove({ output: 'industrialforegoing:laser_drill' })

    event.shaped('industrialforegoing:machine_frame_pity', [
        'AEA',
        'BCB',
        'ADA'
    ], {
        A: '#minecraft:logs',
        B: 'alltheores:bronze_gear',
        C: 'create:railway_casing',
        D: 'minecraft:iron_block',
        E: 'createmechanisms:wooden_mechanism'
    }).id('144craft2:immersive_eng/minecraft/shaped/industrialforegoing/machine_frame_pity')

    event.shaped('industrialforegoing:dissolution_chamber', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: '#c:plastics',
        B: 'create:precision_mechanism',
        C: 'alltheores:electrum_plate',
        D: 'industrialforegoing:machine_frame_pity',
        E: 'create:brass_ingot',
        F: '#c:gears/diamond'
    }).id('144craft2:immersive_eng/minecraft/shaped/industrialforegoing/dissolution_chamber')

    event.shaped('industrialforegoing:ore_laser_base', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: '#c:plastics',
        B: 'modern_industrialization:titanium_drill_head',
        C: 'modern_industrialization:digital_circuit_board',
        D: 'industrialforegoing:machine_frame_advanced',
        E: 'alltheores:netherite_gear',
        F: 'cataclysm:witherite_ingot'
    }).id('144craft2:immersive_eng/minecraft/shaped/industrialforegoing/ore_laser_base')

    event.shaped('industrialforegoing:laser_drill', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: '#c:plastics',
        B: 'kubejs:larp_crystal',
        C: 'bigreactors:blutonium_ingot',
        D: 'industrialforegoing:machine_frame_simple',
        E: '#c:gears/enderium',
        F: 'mekanism:elite_control_circuit'
    }).id('144craft2:immersive_eng/minecraft/shaped/industrialforegoing/laser_drill')

    event.remove({ output: 'industrialforegoing:machine_frame_simple' })
    event.custom({
        type: 'industrialforegoing:dissolution_chamber',
        input: [
            {
                tag: 'c:plastics'
            },
            {
                tag: 'industrialforegoing:machine_frame/pity'
            },
            {
                tag: 'c:plastics'
            },
            {
                item: 'alltheores:electrum_rod'
            },
            {
                item: 'alltheores:electrum_rod'
            },
            {
                item: 'alltheores:constantan_plate'
            },
            {
                item: 'modern_industrialization:basic_upgrade'
            },
            {
                item: 'alltheores:constantan_plate'
            }
        ],
        inputFluid: {
            amount: 250,
            fluid: 'industrialforegoing:latex'
        },
        output: {
            count: 1,
            id: 'industrialforegoing:machine_frame_simple'
        },
        processingTime: 300
    }).id('144craft2:immersive_eng/industrialforegoing/dissolution_chamber/industrialforegoing/machine_frame_simple')

    event.remove({ output: 'industrialforegoing:machine_frame_advanced' })
    event.custom({
        type: 'industrialforegoing:dissolution_chamber',
        input: [
            {
                item: 'minecraft:nether_star'
            },
            {
                tag: 'industrialforegoing:machine_frame/simple'
            },
            {
                item: 'minecraft:nether_star'
            },
            {
                item: 'irons_spellbooks:ender_rune'
            },
            {
                item: 'irons_spellbooks:ender_rune'
            },
            {
                item: 'modern_industrialization:advanced_upgrade'
            },
            {
                item: 'oritech:machine_core_4'
            },
            {
                item: 'modern_industrialization:advanced_upgrade'
            }
        ],
        inputFluid: {
            amount: 500,
            fluid: 'industrialforegoing:pink_slime'
        },
        output: {
            count: 1,
            id: 'industrialforegoing:machine_frame_advanced'
        },
        processingTime: 300
    }).id('144craft2:immersive_eng/industrialforegoing/dissolution_chamber/industrialforegoing/machine_frame_advanced')

    event.remove({ output: 'industrialforegoing:machine_frame_supreme' })
    event.custom({
        type: 'industrialforegoing:dissolution_chamber',
        input: [
            {
                item: 'modern_industrialization:turbo_upgrade'
            },
            {
                tag: 'industrialforegoing:machine_frame/advanced'
            },
            {
                item: 'modern_industrialization:turbo_upgrade'
            },
            {
                item: 'oritech:heisenberg_compensator'
            },
            {
                item: 'oritech:heisenberg_compensator'
            },
            {
                item: 'cataclysm:cursium_ingot'
            },
            {
                item: 'cataclysm_spellbooks:abyssal_rune'
            },
            {
                item: 'cataclysm:cursium_ingot'
            }
        ],
        inputFluid: {
            amount: 135,
            fluid: 'industrialforegoing:ether_gas'
        },
        output: {
            count: 1,
            id: 'industrialforegoing:machine_frame_supreme'
        },
        processingTime: 300
    }).id('144craft2:immersive_eng/industrialforegoing/dissolution_chamber/industrialforegoing/machine_frame_supreme')

    event.remove({ output: 'industrialforegoing:speed_addon_tier_1' })
    event.custom({
        type: 'industrialforegoing:dissolution_chamber',
        input: [
            {
                item: 'minecraft:diamond'
            },
            {
                item: 'create:precision_mechanism'
            },
            {
                item: 'minecraft:diamond'
            },
            {
                item: 'alltheores:constantan_gear'
            },
            {
                item: 'alltheores:constantan_gear'
            },
            {
                item: 'modern_industrialization:invar_large_plate'
            },
            {
                item: 'modern_industrialization:steel_upgrade'
            },
            {
                item: 'modern_industrialization:invar_large_plate'
            }
        ],
        inputFluid: {
            amount: 1000,
            fluid: 'industrialforegoing:latex'
        },
        output: {
            count: 1,
            id: 'industrialforegoing:speed_addon_tier_1'
        },
        processingTime: 200
    }).id('144craft2:immersive_eng/industrialforegoing/dissolution_chamber/industrialforegoing/speed_addon_tier_1')

    event.remove({ output: 'industrialforegoing:speed_addon_tier_2' })
    event.custom({
        type: 'industrialforegoing:dissolution_chamber',
        input: [
            {
                item: 'minecraft:netherite_ingot'
            },
            {
                item: 'industrialforegoing:speed_addon_tier_1'
            },
            {
                item: 'minecraft:netherite_ingot'
            },
            {
                item: 'alltheores:electrum_gear'
            },
            {
                item: 'alltheores:electrum_gear'
            },
            {
                item: 'modern_industrialization:steel_large_plate'
            },
            {
                item: 'addictives:caffeine'
            },
            {
                item: 'modern_industrialization:steel_large_plate'
            }
        ],
        inputFluid: {
            amount: 1000,
            fluid: 'industrialforegoing:latex'
        },
        output: {
            count: 1,
            id: 'industrialforegoing:speed_addon_tier_2'
        },
        processingTime: 200
    }).id('144craft2:immersive_eng/industrialforegoing/dissolution_chamber/industrialforegoing/speed_addon_tier_2')

    event.remove({ output: 'industrialforegoing:processing_addon_tier_1' })
    event.custom({
        type: 'industrialforegoing:dissolution_chamber',
        input: [
            {
                item: 'minecraft:diamond'
            },
            {
                item: 'create:precision_mechanism'
            },
            {
                item: 'minecraft:diamond'
            },
            {
                item: 'alltheores:constantan_gear'
            },
            {
                item: 'alltheores:constantan_gear'
            },
            {
                item: 'modern_industrialization:aluminum_large_plate'
            },
            {
                item: 'modern_industrialization:steel_upgrade'
            },
            {
                item: 'modern_industrialization:aluminum_large_plate'
            }
        ],
        inputFluid: {
            amount: 1000,
            fluid: 'industrialforegoing:latex'
        },
        output: {
            count: 1,
            id: 'industrialforegoing:processing_addon_tier_1'
        },
        processingTime: 200
    }).id('144craft2:immersive_eng/industrialforegoing/dissolution_chamber/industrialforegoing/processing_addon_tier_1')

    event.remove({ output: 'industrialforegoing:processing_addon_tier_2' })
    event.custom({
        type: 'industrialforegoing:dissolution_chamber',
        input: [
            {
                item: 'minecraft:netherite_ingot'
            },
            {
                item: 'industrialforegoing:processing_addon_tier_1'
            },
            {
                item: 'minecraft:netherite_ingot'
            },
            {
                item: 'alltheores:electrum_gear'
            },
            {
                item: 'alltheores:electrum_gear'
            },
            {
                item: 'modern_industrialization:steel_large_plate'
            },
            {
                item: 'addictives:unstable_mix'
            },
            {
                item: 'modern_industrialization:steel_large_plate'
            }
        ],
        inputFluid: {
            amount: 1000,
            fluid: 'industrialforegoing:latex'
        },
        output: {
            count: 1,
            id: 'industrialforegoing:processing_addon_tier_2'
        },
        processingTime: 200
    }).id('144craft2:immersive_eng/industrialforegoing/dissolution_chamber/industrialforegoing/processing_addon_tier_2')

    event.shaped('industrialforegoing:fluid_extractor', [
        'ACA',
        'BDB',
        'AEA'
    ], {
        A: 'minecraft:iron_ingot',
        B: 'alltheores:bronze_block',
        C: 'createmechanisms:fluid_mechanism',
        D: 'industrialforegoing:machine_frame_pity',
        E: 'create:mechanical_piston'
    }).id('144craft2:immersive_eng/minecraft/shaped/industrialforegoing/fluid_extractor')

    event.remove({ id: 'industrialforegoing:fluid_extractor' })
})
