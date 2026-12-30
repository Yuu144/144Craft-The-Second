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

})