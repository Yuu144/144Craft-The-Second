ServerEvents.recipes(event => {
    // Nasa Workbench
    event.remove({ id: 'ad_astra:nasa_workbench' })
    event.shaped('ad_astra:nasa_workbench', ['|#|', 'ACA', '#B#'], {
        '|': '#ad_astra:iron_rods',
        '#': '#ad_astra:steel_plates',
        B: '#ad_astra:steel_blocks',
        A: 'modern_industrialization:robot_arm',
        C: 'tfmg:lithium_charge'
    }).id('144craft2:ad_astra/nasa_workbench')
})
