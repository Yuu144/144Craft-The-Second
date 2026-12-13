ServerEvents.recipes(event => {
    // Reinforced Reactor Controller
    event.remove({ id: 'bigreactors:reactor/reinforced/controller_ingots_uranium' })
    event.remove({ id: 'bigreactors:reactor/reinforced/controller_ingots_yellorium' })
    event.shaped('bigreactors:reinforced_reactorcontroller', [
        'CTC',
        'YDY',
        'HRH'
    ], {
        C: 'bigreactors:reinforced_reactorcasing',
        T: 'modern_industrialization:titanium_large_plate',
        Y: 'mekanism:elite_control_circuit',
        D: '#c:storage_blocks/diamond',
        H: 'mekanism:hdpe_sheet',
        R: 'oritech:super_ai_chip'
    }).id('144craft2:bigreactors/reinforced/controller_ingots_uranium')

    // Reinforced Reactor Casing
    event.remove({ id: 'bigreactors:reactor/reinforced/casing' })
    event.shaped('bigreactors:reinforced_reactorcasing', [
        'ITI',
        'GCG',
        'IHI'
    ], {
        I: '#c:ingots/steel',
        G: '#c:ingots/graphite',
        C: '#c:storage_blocks/iron',
        T: 'modern_industrialization:titanium_plate',
        H: 'mekanism:hdpe_sheet'
    }).id('144craft2:bigreactors/reinforced/casing')
    // Reinforced Reactor Control Rod
    event.remove({ id: 'bigreactors:reactor/reinforced/controlrod' })
    event.shaped('bigreactors:reinforced_reactorcontrolrod', [
        'CRC',
        'MXM',
        'CGC'
    ], {
        C: 'bigreactors:reinforced_reactorcasing',
        R: 'oritech:advanced_computing_engine',
        M: 'modern_industrialization:advanced_motor',
        X: 'tfmg:steel_mechanism',
        G: '#c:ingots/graphite'
    }).id('144craft2:bigreactors/reinforced/controlrod')
})
