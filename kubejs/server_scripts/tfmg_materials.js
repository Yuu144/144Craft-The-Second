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

    event.remove({ id: 'tfmg:crafting/materials/blast_stove' })
    event.shaped('2x tfmg:blast_stove', [
        'AA ',
        'BBD',
        'CC '
    ], {
        A: 'tfmg:cast_iron_pipe',
        B: 'tfmg:cast_iron_fluid_tank',
        C: 'tfmg:fireproof_bricks',
        D: 'create_sa:hydraulic_engine'
    }).id('144craft2:tfmg/blast_stove')

    event.remove({ id: 'tfmg:crafting/materials/blast_furnace_output' })
    event.shaped('tfmg:blast_furnace_output', [
        'ABA',
        'CDC',
        'ACA'
    ], {
        A: 'tfmg:fireproof_bricks',
        B: 'create_sa:hydraulic_engine',
        C: 'tfmg:cast_iron_pipe',
        D: 'tfmg:cast_iron_block'
    }).id('144craft2:tfmg/blast_furnace_output')
})
