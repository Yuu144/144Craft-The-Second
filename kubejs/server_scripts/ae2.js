ServerEvents.recipes(event => {

    // MI processors and printed circuits
    event.remove({ id: 'modern_industrialization:compat/ae2/calculation_processor' })
    event.remove({ id: 'modern_industrialization:compat/ae2/engineering_processor' })
    event.remove({ id: 'modern_industrialization:compat/ae2/logic_processor' })
    event.remove({ id: 'modern_industrialization:compat/ae2/printed_calculation_processor' })
    event.remove({ id: 'modern_industrialization:compat/ae2/printed_engineering_processor' })
    event.remove({ id: 'modern_industrialization:compat/ae2/printed_logic_processor' })
    event.remove({ id: 'modern_industrialization:compat/ae2/printed_silicon_from_ingot' })

    event.remove({ output: 'ae2:controller' })
    event.remove({ output: 'ae2:formation_core' })
    event.remove({ output: 'ae2:annihilation_core' })
    event.remove({ output: 'ae2:inscriber' })
    event.remove({ output: 'extendedae:void_cell' })
    event.remove({ output: 'advanced_ae:reaction_chamber' })
    event.remove({ output: 'ae2:silicon' })

    event.custom({
        type: 'create:compacting',
        ingredients: [
            { item: 'ae2:charged_certus_quartz_crystal' },
            { item: 'ae2:fluix_dust' },
            { item: 'ae2:logic_processor' }
        ],
        results: [
            { id: 'ae2:formation_core', count: 2 }
        ]
    }).heated().id('144craft2:ae2/fcore')

    event.custom({
        type: 'create:compacting',
        ingredients: [
            { item: 'minecraft:quartz' },
            { item: 'ae2:fluix_dust' },
            { item: 'ae2:calculation_processor' }
        ],
        results: [
            { id: 'ae2:annihilation_core', count: 2 }
        ]
    }).heated().id('144craft2:ae2/acore')

    event.custom({
        "type": "create:mechanical_crafting",
        "accept_mirrored": false,
        "category": "misc",
        "key": {
            "A": {
            "item": 'ae2:smooth_sky_stone_block'
            },
            "B": {
            "item": 'ae2:charged_certus_quartz_crystal'
            },
            "C": {
            "item": 'ae2:fluix_crystal'
            },
            "D": {
            "item": 'ae2:logic_processor'
            },
            "E": {
            "item": 'ae2:engineering_processor'
            },
            "F": {
            "item": 'ae2:calculation_processor'
            }
        },
        "pattern": [
            "AABAA",
            "ACFCA",
            "BDCDB",
            "ACECA",
            "AABAA"
        ],
        "result": {
            "count": 1,
            "id": 'ae2:controller'
        },
        "show_notification": false
    }).id("144craft2:ae2/controller")

    event.custom({
        type: 'modern_industrialization:circuit_assembler',
        eu: 48,
        duration: 400,
        item_inputs: [
            { item: 'tfmg:unfinished_insulator', amount: 2 },
            { item: 'create:mechanical_press', amount: 2 },
            { tag: 'c:ingots/cupronickel', amount: 2 },
            { item: 'mekanism:steel_casing', amount: 1 },
            { tag: 'c:ingots/steel', amount: 2 },
            { tag: 'c:ingots/osmium', amount: 2 }
        ],
        item_outputs: [{ item: 'ae2:inscriber', amount: 1 }]
    }).id('144craft2:ae2/inscriber')

    event.custom({
    
        "type": "oritech:particle_collision",
            "fluidInput": {
            "amount": 0,
            "fluid": "minecraft:empty"
        },
            "fluidOutputs": [],
            "ingredients": [
        {
            "tag": "allthecompressed:5x"
        },
        {
            "tag": "allthecompressed:5x"
        }
        ],
            "results": [
        {
            "count": 1,
            "id": "ae2:singularity"
        }
        ],
            "time": 10000

    }).id('144craft2:ae2/oritech/particle_collision/ae2/singularity')

    event.custom({

        type: 'create:pressing',
        ingredients: [
            { tag: 'allthecompressed:2x' }
        ],
        results: [
            { id: 'ae2:matter_ball', count: 8 }
        ]

    }).id('144craft2:ae2/create/pressing/ae2/matter_ball')

    event.shaped('extendedae:void_cell', [
        'ABA',
        'CDC',
        'EEE'
    ],{
        A:'ae2:quartz_glass',
        B:'trashcans:ultimate_trash_can',
        C:'ae2:void_card',
        D:'ae2:cell_component_16k',
        E:'minecraft:amethyst_shard'
    }).id('144craft2:ae2/minecraft/shaped/extendedae/void_cell')

    event.shaped('advanced_ae:reaction_chamber', [
        'ABA',
        'ACA',
        'DED'
    ],{
        A:'ae2:fluix_dust',
        B:'create:precision_mechanism',
        C:'ae2:vibration_chamber',
        D:'minecraft:glowstone',
        E:'minecraft:bucket'
    }).id('144craft2:ae2/minecraft/shaped/advanced_ae/reaction_chamber')

    event.replaceInput({ id: 'ae2:network/wireless_booster' }, 'minecraft:iron_ingot', 'modern_industrialization:tungsten_large_plate')
})
