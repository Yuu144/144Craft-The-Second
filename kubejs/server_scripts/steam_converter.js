ServerEvents.recipes(event => {
    // Steam Converter
    event.shaped('modern_industrialization:electric_steam_converter', ['SES', 'PCP', 'SES'], {
        S: 'modern_industrialization:stainless_steel_plate',
        E: 'modern_industrialization:electronic_circuit',
        P: 'modern_industrialization:advanced_pump',
        C: 'modern_industrialization:clean_stainless_steel_machine_casing'
    }).id('144craft2:steam_converter')

    // Liquid Steam -> Steam
    event.custom({
        type: 'modern_industrialization:steam_converter',
        eu: 2,
        duration: 1,
        fluid_inputs: [{ fluid: 'mekanism:steam', amount: 16000 }],
        fluid_outputs: [{ fluid: 'modern_industrialization:steam', amount: 16000 }]
    }).id('144craft2:steam_converter/steam')
})
