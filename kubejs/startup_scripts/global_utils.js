const $CreateGoggles = Java.loadClass("com.simibubi.create.content.equipment.goggles.GogglesItem");
const $IntegerProperty = Java.loadClass('net.minecraft.world.level.block.state.properties.IntegerProperty')

global.ASPECT_NODE_STATE = $IntegerProperty.create('aspect', 0, 7)

$CreateGoggles.addIsWearingPredicate((player) =>
  Ingredient.of("scrapped:alchemists_vision").testItem(player.headArmorItem),
);

global.buddingOsmium = tick => {
  const { block, level } = tick;
  const pos = block.getPos();
  const Direction = Java.loadClass('net.minecraft.core.Direction');

  const growBuds = () => {
    Direction.values().forEach(face => {
      const offsetPos = pos.relative(face);
      const adjacentBlockId = level.getBlock(offsetPos).id;
      const chanceOfGrowth = 0.1;
      const randomValue = Math.random();

      const blockTypes = {
        'minecraft:air': 'osmium_cluster',
      };

      const blockType = blockTypes[adjacentBlockId];
      if (blockType && randomValue < chanceOfGrowth) {
        const command = `setblock ${offsetPos.getX()} ${offsetPos.getY()} ${offsetPos.getZ()} scrapped:${blockType}[facing=${face}]`;
        tick.server.runCommandSilent(command);
      }
    });
  };
  growBuds();
};