ServerEvents.recipes(event => {

    event.remove({ output: 'bigreactors:graphite_ingot' })
    event.remove({ output: 'bigreactors:reprocessorcontroller' })

    event.custom({
        type: 'create:mixing',
        ingredients: [
            { item: 'minecraft:coal_block' }
        ],
        results: [
            {
                "amount": 250,
                "id": "kubejs:ctl"
            }
        ]
    }).heated().id('144craft2:extreme_reactors/create/mixing/kubejs/ctl')

    event.custom({
        type: 'dndesires:hydraulic_compacting',
        ingredients: [
            { 
                "type": "neoforge:single",
                "amount": 125,
                "fluid": "kubejs:ctl"
            }
        ],
        results: [
            { id: 'bigreactors:graphite_ingot', count: 4 }
        ]
    }).id('144craft2:extreme_reactors/dndesires/hydraulic_compacting/bigreactors/graphite_ingot')

    // Reprocessor controller
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 400,
        item_inputs: [
            { item: 'bigreactors:reprocessorcasing', amount: 4 },
            { item: 'bigreactors:cyanite_ingot', amount: 2 },
            { item: 'createmechanisms:advanced_precision_mechanism', amount: 1 },
            { item: 'mekanism:pressurized_reaction_chamber', amount: 1 },
            { item: 'adastraplanets:pallorite_plate', amount: 1 }
        ],
        item_outputs: [{ item: 'bigreactors:reprocessorcontroller', amount: 1 }]
    }).id('144craft2:extreme_reactors/modern_industrialization/assembler/bigreactors/reprocessorcontroller')

    // Reprocessor casing
    event.remove({ id: 'bigreactors:reprocessor/casing' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 400,
        item_inputs: [
            { item: 'adastraplanets:umbrite_plate', amount: 4 },
            { tag: 'c:ingots/cyanite', amount: 4 }
        ],
        fluid_inputs: [{ fluid: 'extended_industrialization:distilled_water', amount: 1000 }],
        item_outputs: [{ item: 'bigreactors:reprocessorcasing', amount: 2 }]
    }).id('144craft2:extreme_reactors/modern_industrialization/assembler/bigreactors/reprocessorcasing')

    // Reprocessor output port
    event.remove({ id: 'bigreactors:reprocessor/outputport' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 400,
        item_inputs: [
            { item: 'bigreactors:reprocessorcasing', amount: 4 },
            { item: 'modern_industrialization:annealed_copper_ingot', amount: 2 },
            { tag: 'c:chests', amount: 2 },
            { item: 'ae2:logic_processor', amount: 1 }
        ],
        item_outputs: [{ item: 'bigreactors:reprocessoroutputport', amount: 1 }]
    }).id('144craft2:extreme_reactors/modern_industrialization/assembler/bigreactors/reprocessoroutputport')

    // Reprocessor fluid injector
    event.remove({ id: 'bigreactors:reprocessor/fluidinjector' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 400,
        item_inputs: [
            { item: 'bigreactors:reprocessorcasing', amount: 4 },
            { item: 'adastraplanets:pallorite_ingot', amount: 2 },
            { item: 'modern_industrialization:annealed_copper_ingot', amount: 2 },
            { item: 'minecraft:piston', amount: 1 }
        ],
        item_outputs: [{ item: 'bigreactors:reprocessorfluidinjector', amount: 1 }]
    }).id('144craft2:extreme_reactors/modern_industrialization/assembler/bigreactors/reprocessorfluidinjector')

    // Reprocessor waste injector
    event.remove({ id: 'bigreactors:reprocessor/wasteinjector' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 400,
        item_inputs: [
            { item: 'bigreactors:reprocessorcasing', amount: 4 },
            { tag: 'c:ingots/cyanite', amount: 2 },
            { tag: 'c:dusts/redstone', amount: 2 },
            { item: 'minecraft:sticky_piston', amount: 1 }
        ],
        item_outputs: [{ item: 'bigreactors:reprocessorwasteinjector', amount: 1 }]
    }).id('144craft2:extreme_reactors/modern_industrialization/assembler/bigreactors/reprocessorwasteinjector')

    // Reprocessor collector
    event.remove({ id: 'bigreactors:reprocessor/collector' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 400,
        item_inputs: [
            { item: 'bigreactors:reprocessorcasing', amount: 4 },
            { item: 'adastraplanets:pallorite_plate', amount: 2 },
            { tag: 'c:ingots/netherite', amount: 2 },
            { item: 'minecraft:hopper', amount: 1 }
        ],
        item_outputs: [{ item: 'bigreactors:reprocessorcollector', amount: 1 }]
    }).id('144craft2:extreme_reactors/modern_industrialization/assembler/bigreactors/reprocessorcollector')

    // Reprocessor power port
    event.remove({ id: 'bigreactors:reprocessor/powerport' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 400,
        item_inputs: [
            { item: 'bigreactors:reprocessorcasing', amount: 4 },
            { item: 'modern_industrialization:neodymium_block', amount: 2 },
            { item: 'mekanism:advanced_energy_cube', amount: 2 },
            { item: 'ae2:logic_processor', amount: 1 }
        ],
        item_outputs: [{ item: 'bigreactors:reprocessorpowerport', amount: 1 }]
    }).id('144craft2:extreme_reactors/modern_industrialization/assembler/bigreactors/reprocessorpowerport')

    // Reprocessor glass
    event.remove({ id: 'bigreactors:reprocessor/glass' })

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 64,
        duration: 400,
        item_inputs: [
            { item: 'bigreactors:reprocessorcasing', amount: 1 },
            { tag: 'c:glass_blocks', amount: 2 }
        ],
        item_outputs: [{ item: 'bigreactors:reprocessorglass', amount: 1 }]
    }).id('144craft2:extreme_reactors/modern_industrialization/assembler/bigreactors/reprocessorglass')

})