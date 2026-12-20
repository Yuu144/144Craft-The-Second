ClientEvents.lang('en_us', event => {
    event.renameItem('ad_astra:nasa_workbench', 'ESA Workbench')
    event.renameItem('adastraplanets:advanced_nasa_workbench', 'Advanced ESA Workbench')
    event.renameItem('adastraplanets:stellar_nasa_workbench', 'Stellar ESA Workbench')
    event.renameItem('kubejs:uranium_plasma_bucket', 'Uranium Plasma')
})
ItemEvents.modifyTooltips(event => {
    // Uranium Plasma
    event.add('kubejs:uranium_plasma_bucket', [Text.darkGreen('Uranium potens fulgureum'), Text.yellow('Made by Zhu-li')])
})
