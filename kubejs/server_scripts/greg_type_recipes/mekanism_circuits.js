ServerEvents.recipes(event => {
    event.remove({ id: 'oritech:atomicforge/compat/mekanism/basic_control_circuit' })
    event.remove({ id: 'oritech:atomicforge/compat/mekanism/advanced_control_circuit' })
    event.remove({ id: 'oritech:atomicforge/compat/mekanism/elite_control_circuit' })
    event.remove({ id: 'oritech:atomicforge/compat/mekanism/ultimate_control_circuit' })

    event.remove({ output: 'mekanism:alloy_infused' })
    event.custom({
        type: "mekanism:metallurgic_infusing",
        chemical_input: {
            amount: 10,
            tag: "mekanism:redstone"
        },
        item_input: {
            count: 2,
            tag: "c:ingots/bronze"
        },
        output: {
            count: 1,
            id: "mekanism:alloy_infused"
        },
        per_tick_usage: false
    }).id('144craft2:greg_type_recipes/mekanism_circuits/mekanism/metallurgic_infusing/mekanism/alloy_infused')

    event.remove({ output: 'mekanism:alloy_reinforced' })
    event.custom({
        type: "mekanism:metallurgic_infusing",
        chemical_input: {
            amount: 10,
            id: "mekanism:sulfur_dioxide"
        },
        item_input: {
            count: 1,
            item: "mekanism:alloy_infused"
        },
        output: {
            count: 1,
            id: "mekanism:alloy_reinforced"
        },
        per_tick_usage: false
    }).id('144craft2:greg_type_recipes/mekanism_circuits/mekanism/metallurgic_infusing/mekanism/alloy_reinforced')

    event.custom({
        type: "oritech:foundry",
        ingredients: [
            {
                tag: "c:ingots/bronze"
            },
            {
                tag: "c:dusts/redstone"
            }
        ],
        results: [
            {
                count: 1,
                id: "mekanism:alloy_infused"
            }
        ],
        time: 80
    }).id('144craft2:greg_type_recipes/mekanism_circuits/oritech/foundry/mekanism/alloy_infused')

    event.remove({ output: 'mekanism:basic_control_circuit' })
    event.custom({
        type: "modern_industrialization:assembler",
        duration: 50,
        eu: 32,
        item_inputs: [
            {
                amount: 2,
                item: "modern_industrialization:capacitor"
            },
            {
                amount: 2,
                tag: "c:ingots/bronze"
            }
        ],
        fluid_inputs: [
            {
                fluid: "modern_industrialization:molten_redstone",
                amount: 250
            }
        ],
        item_outputs: [
            {
                amount: 1,
                item: "mekanism:basic_control_circuit"
            }
        ]
    }).id('144craft2:greg_type_recipes/mekanism_circuits/modern_industrialization/assembler/mekanism/basic_control_circuit')

    event.remove({ output: 'mekanism:advanced_control_circuit' })
    event.custom({
        type: "modern_industrialization:circuit_assembler",
        duration: 50,
        eu: 64,
        item_inputs: [
            {
                amount: 1,
                item: "mekanism:basic_control_circuit"
            },
            {
                amount: 2,
                item: "modern_industrialization:transistor"
            },
            {
                amount: 1,
                item: "kubejs:osmium_large_plate"
            }
        ],
        fluid_inputs: [
            {
                fluid: "modern_industrialization:molten_redstone",
                amount: 500
            }
        ],
        item_outputs: [
            {
                amount: 1,
                item: "mekanism:advanced_control_circuit"
            }
        ]
    }).id('144craft2:greg_type_recipes/mekanism_circuits/modern_industrialization/circuit_assembler/mekanism/advanced_control_circuit')

    event.remove({ output: 'mekanism:elite_control_circuit' })
    event.custom({
        type: "modern_industrialization:circuit_assembler",
        duration: 50,
        eu: 128,
        item_inputs: [
            {
                amount: 1,
                item: "mekanism:advanced_control_circuit"
            },
            {
                amount: 1,
                item: "kubejs:electrum_large_plate"
            },
            {
                amount: 2,
                item: "alltheores:signalum_plate"
            },
            {
                amount: 1,
                item: "modern_industrialization:op_amp"
            },
            {
                amount: 2,
                item: "oritech:reinforced_carbon_sheet"
            }
        ],
        fluid_inputs: [
            {
                fluid: "modern_industrialization:hydrochloric_acid",
                amount: 500
            }
        ],
        item_outputs: [
            {
                amount: 1,
                item: "mekanism:elite_control_circuit"
            }
        ]
    }).id('144craft2:greg_type_recipes/mekanism_circuits/modern_industrialization/circuit_assembler/mekanism/elite_control_circuit')

    event.remove({ output: 'mekanism:ultimate_control_circuit' })
    event.custom({
        type: "modern_industrialization:circuit_assembler",
        duration: 50,
        eu: 256,
        item_inputs: [
            {
                amount: 1,
                item: "mekanism:elite_control_circuit"
            },
            {
                amount: 2,
                item: "mekanism:ingot_refined_obsidian"
            },
            {
                amount: 1,
                item: "oritech:overcharged_crystal"
            },
            {
                amount: 4,
                item: "oritech:reinforced_carbon_sheet"
            },
            {
                amount: 1,
                item: "oritech:super_ai_chip"
            },
            {
                amount: 4,
                item: "bigreactors:cyanite_ingot"
            },
            {
                amount: 2,
                item: "modern_industrialization:advanced_upgrade"
            }
        ],
        item_outputs: [
            {
                amount: 1,
                item: "mekanism:ultimate_control_circuit"
            }
        ]
    }).id('144craft2:greg_type_recipes/mekanism_circuits/modern_industrialization/circuit_assembler/mekanism/ultimate_control_circuit')
})
