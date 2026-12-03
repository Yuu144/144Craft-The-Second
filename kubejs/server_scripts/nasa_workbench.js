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
})
