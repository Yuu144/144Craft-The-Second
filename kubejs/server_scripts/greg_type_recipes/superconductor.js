ServerEvents.recipes(event => {
    event.remove({ id: 'modern_industrialization:alloy/mixer/superconductor/tiny_dust' })
    event.remove({ id: 'modern_industrialization:alloy/mixer/superconductor/dust' })
    event.remove({ id: 'modern_industrialization:materials/vacuum_freezer/liquid_air' })
    event.remove({ id: 'modern_industrialization:materials/superconductor/vacuum_freezer/hot_ingot' })

    event.custom({
        "type": "modern_industrialization:mixer",
        "duration": 100,
        "eu": 2,
        "item_inputs": [
            {
                "amount": 3,
                "tag": "c:dusts/iridium"
            },
            {
                "amount": 6,
                "tag": "c:dusts/annealed_copper"
            },
            {
                "amount": 6,
                "tag": "c:dusts/yttrium"
            },
            {
                "amount": 4,
                "tag": "c:dusts/neodymium"
            }
        ],
        "fluid_inputs": [
            {
                "amount": 500,
                "fluid": "kubejs:liquid_plutonium"
            }
        ],
        "item_outputs": [
            {
                "amount": 9,
                "item": "modern_industrialization:superconductor_dust"
            }
        ]
    }).id('144craft2:greg_type_recipes/superconductor/modern_industrialization/mixer/modern_industrialization/superconductor_dust')

    event.custom({
        "type": "modern_industrialization:mixer",
        "duration": 100,
        "eu": 2,
        "item_inputs": [
            {
                "amount": 3,
                "tag": "c:tiny_dusts/iridium"
            },
            {
                "amount": 6,
                "tag": "c:tiny_dusts/annealed_copper"
            },
            {
                "amount": 6,
                "tag": "c:tiny_dusts/yttrium"
            },
            {
                "amount": 4,
                "tag": "c:tiny_dusts/neodymium"
            }
        ],
        "item_outputs": [
            {
                "amount": 9,
                "item": "modern_industrialization:superconductor_tiny_dust"
            }
        ]
    }).id('144craft2:greg_type_recipes/superconductor/modern_industrialization/mixer/modern_industrialization/superconductor_tiny_dust')

    // liquid plutonium
    event.custom({
        "type": "mekanism:rotary",
        "chemical_input": {
            "amount": 1,
            "chemical": "mekanism:plutonium"
        },
        "fluid_output": {
            "amount": 1,
            "id": "kubejs:liquid_plutonium"
        }
    }).id('144craft2:greg_type_recipes/superconductor/mekanism/rotary/kubejs/liquid_plutonium')
})
