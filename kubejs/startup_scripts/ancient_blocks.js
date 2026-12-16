// Ancient Blocks unbreakable
const ANCIENT_BLOCKS = [
    'adastraplanets:ancient_stone',
    'adastraplanets:ancient_bricks',
    'adastraplanets:cracked_ancient_bricks',
    'adastraplanets:ancient_pillar',
    'adastraplanets:ancient_rune_stone',
    'adastraplanets:ancient_brick_wall',
    'adastraplanets:ancient_brick_slab',
    'adastraplanets:ancient_brick_stairs',
    'adastraplanets:ancient_gate'
]

BlockEvents.modification(event => {
    ANCIENT_BLOCKS.forEach(id => {
        event.modify(id, block => {
            block.destroySpeed = -1
            block.explosionResistance = 3600000
        })
    })
})
