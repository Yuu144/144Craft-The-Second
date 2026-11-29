ServerEvents.recipes(event => {
    // Lithium Charge
    const lithiumCharge = 'tfmg:crafting/materials/lithium_charge'
    event.remove({ id: lithiumCharge })
    event.custom({
        type: 'minecraft:crafting_shaped',
        category: 'misc',
        pattern: [' P ', 'LLL', ' A '],
        key: {
            A: { tag: 'c:plates/aluminum' },
            L: [
                { tag: 'c:ingots/lithium' },
                { tag: 'c:dusts/lithium' }
            ],
            P: { item: 'mekanism:hdpe_sheet' }
        },
        result: { id: 'tfmg:lithium_charge', count: 1 }
    }).id(lithiumCharge)
})
