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

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 48,
        duration: 300,
        item_inputs: [
            { item: 'oritech:reinforced_carbon_sheet', amount: 4 },
            { item: 'modern_industrialization:silicon_plate', amount: 2 },
            { item: 'alltheores:gold_dust', amount: 2 },
            { item: 'minecraft:glass_pane', amount: 2 }
        ],
        item_outputs: [{ item: 'ad_astra:space_helmet', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/space_helmet')

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 48,
        duration: 300,
        item_inputs: [
            { item: 'oritech:reinforced_carbon_sheet', amount: 6 },
            { item: 'modern_industrialization:silicon_plate', amount: 4 },
            { item: 'alltheores:gold_dust', amount: 2 },
            { item: 'ad_astra:gas_tank', amount: 2 },
            { item: 'ad_astra:oxygen_gear', amount: 1 },
            { item: 'modern_industrialization:electronic_circuit', amount: 1 }
        ],
        item_outputs: [{ item: 'ad_astra:space_suit', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/space_suit')

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 48,
        duration: 300,
        item_inputs: [
            { item: 'oritech:reinforced_carbon_sheet', amount: 5 },
            { item: 'modern_industrialization:silicon_plate', amount: 3 },
            { item: 'alltheores:gold_dust', amount: 2 },
            { item: 'oritech:exo_leggings', amount: 1 }
        ],
        item_outputs: [{ item: 'ad_astra:space_pants', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/space_pants')

    event.custom({
        type: 'modern_industrialization:assembler',
        eu: 48,
        duration: 300,
        item_inputs: [
            { item: 'oritech:reinforced_carbon_sheet', amount: 4 },
            { item: 'modern_industrialization:silicon_plate', amount: 2 },
            { item: 'alltheores:gold_dust', amount: 2 },
            { item: 'oritech:exo_boots', amount: 1 }
        ],
        item_outputs: [{ item: 'ad_astra:space_boots', amount: 1 }]
    }).id('144craft2:adastra/modern_industrialization/assembler/adastra/ad_astra/space_boots')

    event.remove({ id: 'adastraplanets:liner_hood_1' })
    event.custom({
        'type': 'create:sequenced_assembly',
        'ingredient': {
            'item': 'toughasnails:wool_helmet'
        },
        'loops': 1,
        'results': [
            {
                'id': 'adastraplanets:liner_hood_1'
            }
        ],
        'sequence': [
            {
                'type': 'create:deploying',
                'ingredients': [
                    { 'item': 'toughasnails:wool_helmet' },
                    { 'item': 'mekanism:hdpe_sheet' }
                ],
                'results': [
                    { 'id': 'toughasnails:wool_helmet' }
                ]
            },
            {
                'type': 'create:pressing',
                'ingredients': [
                    {
                        'item': 'toughasnails:wool_helmet'
                    }
                ],
                'results': [
                    {
                        'id': 'toughasnails:wool_helmet'
                    }
                ]
            },
            {
                'type': 'create:pressing',
                'ingredients': [
                    {
                        'item': 'toughasnails:wool_helmet'
                    }
                ],
                'results': [
                    {
                        'id': 'toughasnails:wool_helmet'
                    }
                ]
            }
        ],
        'transitional_item': {
            'id': 'toughasnails:wool_helmet'
        }

    }).id('144craft2:adastra/create/sequenced_assembly/adastra/liner_hood_1')

    event.remove({ id: 'adastraplanets:liner_vest_1' })
    event.custom({
        'type': 'create:sequenced_assembly',
        'ingredient': {
            'item': 'toughasnails:wool_chestplate'
        },
        'loops': 1,
        'results': [
            {
                'id': 'adastraplanets:liner_vest_1'
            }
        ],
        'sequence': [
            {
                'type': 'create:deploying',
                'ingredients': [
                    { 'item': 'toughasnails:wool_chestplate' },
                    { 'item': 'mekanism:hdpe_sheet' }
                ],
                'results': [
                    { 'id': 'toughasnails:wool_chestplate' }
                ]
            },
            {
                'type': 'create:pressing',
                'ingredients': [
                    {
                        'item': 'toughasnails:wool_chestplate'
                    }
                ],
                'results': [
                    {
                        'id': 'toughasnails:wool_chestplate'
                    }
                ]
            },
            {
                'type': 'create:pressing',
                'ingredients': [
                    {
                        'item': 'toughasnails:wool_chestplate'
                    }
                ],
                'results': [
                    {
                        'id': 'toughasnails:wool_chestplate'
                    }
                ]
            }
        ],
        'transitional_item': {
            'id': 'toughasnails:wool_chestplate'
        }

    }).id('144craft2:adastra/create/sequenced_assembly/adastra/liner_vest_1')

    event.remove({ id: 'adastraplanets:liner_leggings_1' })
    event.custom({
        'type': 'create:sequenced_assembly',
        'ingredient': {
            'item': 'toughasnails:wool_leggings'
        },
        'loops': 1,
        'results': [
            {
                'id': 'adastraplanets:liner_leggings_1'
            }
        ],
        'sequence': [
            {
                'type': 'create:deploying',
                'ingredients': [
                    { 'item': 'toughasnails:wool_leggings' },
                    { 'item': 'mekanism:hdpe_sheet' }
                ],
                'results': [
                    { 'id': 'toughasnails:wool_leggings' }
                ]
            },
            {
                'type': 'create:pressing',
                'ingredients': [
                    {
                        'item': 'toughasnails:wool_leggings'
                    }
                ],
                'results': [
                    {
                        'id': 'toughasnails:wool_leggings'
                    }
                ]
            },
            {
                'type': 'create:pressing',
                'ingredients': [
                    {
                        'item': 'toughasnails:wool_leggings'
                    }
                ],
                'results': [
                    {
                        'id': 'toughasnails:wool_leggings'
                    }
                ]
            }
        ],
        'transitional_item': {
            'id': 'toughasnails:wool_leggings'
        }

    }).id('144craft2:adastra/create/sequenced_assembly/adastra/liner_leggings_1')

    event.remove({ id: 'adastraplanets:liner_boots_1' })
    event.custom({
        'type': 'create:sequenced_assembly',
        'ingredient': {
            'item': 'toughasnails:wool_boots'
        },
        'loops': 1,
        'results': [
            {
                'id': 'adastraplanets:liner_boots_1'
            }
        ],
        'sequence': [
            {
                'type': 'create:deploying',
                'ingredients': [
                    { 'item': 'toughasnails:wool_boots' },
                    { 'item': 'mekanism:hdpe_sheet' }
                ],
                'results': [
                    { 'id': 'toughasnails:wool_boots' }
                ]
            },
            {
                'type': 'create:pressing',
                'ingredients': [
                    {
                        'item': 'toughasnails:wool_boots'
                    }
                ],
                'results': [
                    {
                        'id': 'toughasnails:wool_boots'
                    }
                ]
            },
            {
                'type': 'create:pressing',
                'ingredients': [
                    {
                        'item': 'toughasnails:wool_boots'
                    }
                ],
                'results': [
                    {
                        'id': 'toughasnails:wool_boots'
                    }
                ]
            }
        ],
        'transitional_item': {
            'id': 'toughasnails:wool_boots'
        }

    }).id('144craft2:adastra/create/sequenced_assembly/adastra/liner_boots_1')
})
