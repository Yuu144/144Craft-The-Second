// Steam Converter (Mekanism steam -> MI steam)

let STEAM_CONVERTER;

MIMachineEvents.registerRecipeTypes(event => {
    STEAM_CONVERTER = event.register('steam_converter')
        .withFluidInputs()
        .withFluidOutputs()
})

MIMachineEvents.registerMachines(event => {
    event.craftingSingleBlock(
        'Steam Converter',
        'steam_converter',
        STEAM_CONVERTER,
        ['electric'],
        -1,
        event.progressBar(77, 34, 'arrow'),
        event.efficiencyBar(38, 62),
        event.energyBar(14, 34),
        0, 0, 1, 1,
        64,
        itemSlots => {},
        fluidSlots => fluidSlots.addSlot(56, 35).addSlot(102, 35),
        true, false, false
    )
});
