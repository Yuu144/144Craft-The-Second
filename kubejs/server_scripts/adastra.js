ServerEvents.recipes(event => {
    // Nasa Workbench
    event.remove({ id: 'ad_astra:nasa_workbench' })
    event.shaped('ad_astra:nasa_workbench', ['|E|', 'ACA', '#B#'], {
        '|': 'modern_industrialization:conveyor',
        '#': '#ad_astra:steel_plates',
        E: 'mekanism:elite_control_circuit',
        B: '#ad_astra:steel_blocks',
        A: 'modern_industrialization:robot_arm',
        C: 'tfmg:lithium_charge'
    }).id('144craft2:ad_astra/nasa_workbench')

    event.remove({ id: 'ad_astra:oxygen_loader' })
    event.shaped('ad_astra:oxygen_loader', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: 'modern_industrialization:stainless_steel_large_plate',
        B: 'ad_astra:fan',
        C: 'ad_astra:gas_tank',
        D: 'modern_industrialization:annealed_copper_wire',
        E: 'createmechanisms:fluid_mechanism'
    }).id('144craft2:ad_astra/minecraft/shaped/ad_astra/oxygen_loader')

    event.remove({ id: 'ad_astra:steel_engine' })
    event.shaped('ad_astra:steel_engine', [
        'AEA',
        'BCB',
        'EDE'
    ], {
        A: 'kubejs:teflon_powder',
        B: 'modern_industrialization:stainless_steel_large_plate',
        C: 'ad_astra:engine_frame',
        D: 'ad_astra:fan',
        E: 'modern_industrialization:steel_large_plate'
    }).id('144craft2:ad_astra/minecraft/shaped/ad_astra/steel_engine')

    event.remove({ id: 'ad_astra:rocket_fin' })
    event.shaped('4x ad_astra:rocket_fin', [
        'BAB',
        'AAA',
        'A A'
    ], {
        B: 'kubejs:teflon_powder',
        A: 'modern_industrialization:steel_large_plate'
    }).id('144craft2:ad_astra/minecraft/shaped/ad_astra/rocket_fin')

    event.remove({ id: 'ad_astra:steel_tank' })
    event.shaped('ad_astra:steel_tank', [
        'ADE',
        'ABC',
        'ADE'
    ], {
        E: 'kubejs:teflon_powder',
        B: 'ad_astra:gas_tank',
        C: 'modern_industrialization:cadmium_rod',
        D: 'modern_industrialization:stainless_steel_large_plate',
        A: 'modern_industrialization:steel_large_plate'
    }).id('144craft2:ad_astra/minecraft/shaped/ad_astra/steel_tank')

    event.remove({ id: 'ad_astra:rocket_nose_cone' })
    event.shaped('ad_astra:rocket_nose_cone', [
        ' A ',
        'BCB',
        'BCB'
    ], {
        A: 'minecraft:lightning_rod',
        B: 'oritech:reinforced_carbon_sheet',
        C: 'modern_industrialization:steel_large_plate'
    }).id('144craft2:ad_astra/minecraft/shaped/ad_astra/rocket_nose_cone')
})
