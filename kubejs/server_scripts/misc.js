ServerEvents.recipes(event => {
    // Snad
    event.remove({ id: 'snad:snad' })

    event.custom({
        type: 'create:mixing',
        ingredients: [
            { item: 'minecraft:sand' },
            { item: 'minecraft:sand' }
        ],
        results: [{ id: 'snad:snad', count: 1 }]
    }).id('144craft2:misc/create/mixing/snad')

    event.custom({
        type: 'modern_industrialization:mixer',
        eu: 2,
        duration: 100,
        item_inputs: [{ item: 'minecraft:sand', amount: 2 }],
        item_outputs: [{ item: 'snad:snad', amount: 1 }]
    }).id('144craft2:misc/modern_industrialization/mixer/snad')

    // Sink
    event.remove({ id: 'cookingforblockheads:sink' })

    event.custom({
        type: 'create:mechanical_crafting',
        accept_mirrored: false,
        category: 'misc',
        key: {
            A: { tag: 'c:ingots/iron' },
            B: { item: 'minecraft:terracotta' },
            C: { item: 'minecraft:water_bucket' }
        },
        pattern: [
            'AAA',
            'BCB',
            'BBB'
        ],
        result: { id: 'cookingforblockheads:sink', count: 1 },
        show_notification: false
    }).id('144craft2:misc/create/mechanical_crafting/cookingforblockheads/sink')
})
