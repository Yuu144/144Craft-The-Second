ServerEvents.recipes(event => {
    event.remove({ id: 'modern_industrialization:electric_age/machine/fusion_reactor_asbl' })
    event.shaped('modern_industrialization:fusion_reactor', [
        'AAA',
        'BCB',
        'AAA'
    ], {
        A: 'bigreactors:ridiculite_block',
        B: 'modern_industrialization:quantum_circuit',
        C: 'modern_industrialization:quantum_machine_hull'
    }).id('144craft2:greg_type_recipes/mi_fusion_reactor/minecraft/shaped/modern_industrialization/fusion_reactor')

    event.remove({ id: 'modern_industrialization:electric_age/hull/highly_advanced_machine_hull_asbl' })
    event.shaped('modern_industrialization:highly_advanced_machine_hull', [
        ' A ',
        'BCB',
        'DED'
    ], {
        A: 'modern_industrialization:processing_unit',
        B: 'modern_industrialization:cadmium_battery',
        C: 'modern_industrialization:highly_advanced_machine_casing',
        D: 'modern_industrialization:annealed_copper_cable',
        E: 'mekanism:ultimate_control_circuit'
    }).id('144craft2:greg_type_recipes/mi_fusion_reactor/minecraft/shaped/modern_industrialization/highly_advanced_machine_hull')

    // Highly Advanced Machine Hull
    const hullAssembler = 'modern_industrialization:assembler_generated/electric_age/hull/highly_advanced_machine_hull'
    event.remove({ id: hullAssembler })
    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 8,
        duration: 200,
        item_inputs: [
            { item: 'modern_industrialization:processing_unit', amount: 1 },
            { item: 'modern_industrialization:cadmium_battery', amount: 2 },
            { item: 'modern_industrialization:highly_advanced_machine_casing', amount: 1 },
            { item: 'modern_industrialization:annealed_copper_cable', amount: 2 },
            { item: 'mekanism:ultimate_control_circuit', amount: 1 }
        ],
        item_outputs: [
            { item: 'modern_industrialization:highly_advanced_machine_hull', amount: 1 }
        ]
    }).id(hullAssembler)
})
