ServerEvents.recipes(event => {

event.custom({
        type: 'modern_industrialization:mixer',
        eu: 48,
        duration: 300,
        item_inputs: [{ item: 'alltheores:fluorite_dust', amount: 4 }],
        fluid_inputs: [{ fluid: 'tfmg:ethylene', amount: 500 },
                       { fluid: 'modern_industrialization:methane', amount: 750 }],
        item_outputs: [{ item: 'kubejs:teflon_powder', amount: 2 }]
    }).id('144craft2:greg_type_recipes/teflon/modern_industrialization/mixer/kubejs/teflon_powder')

event.custom({
        type: 'modern_industrialization:mixer',
        eu: 48,
        duration: 300,
        item_inputs: [{ item: 'alltheores:fluorite_dust', amount: 4 }],
        fluid_inputs: [{ fluid: 'modern_industrialization:ethylene', amount: 750 },
                       { fluid: 'modern_industrialization:methane', amount: 750 }],
        item_outputs: [{ item: 'kubejs:teflon_powder', amount: 2 }]
    }).id('144craft2:greg_type_recipes/teflon/modern_industrialization/mixer/kubejs/teflon_powder_alt')

event.custom({
        type: 'modern_industrialization:mixer',
        eu: 48,
        duration: 300,
        item_inputs: [{ item: 'alltheores:fluorite_dust', amount: 4 }],
        fluid_inputs: [{ fluid: 'mekanism:ethene', amount: 500 },
                       { fluid: 'modern_industrialization:methane', amount: 750 }],
        item_outputs: [{ item: 'kubejs:teflon_powder', amount: 2 }]
    }).id('144craft2:greg_type_recipes/teflon/modern_industrialization/mixer/kubejs/teflon_powder_mekanism')

})