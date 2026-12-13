ServerEvents.recipes(event => {
    // Wyvern Core
    event.remove({ id: 'draconicevolution:components/wyvern_core' })
    event.shaped('draconicevolution:wyvern_core', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'modern_industrialization:superconductor_ingot',
        B: 'draconicevolution:draconium_core',
        C: '#c:nether_stars'
    }).id('144craft2:draconicevolution/components/wyvern_core')
})
