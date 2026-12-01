package dev.craft144.betterdarknesssync;

import net.minecraft.network.RegistryFriendlyByteBuf;
import net.minecraft.network.codec.ByteBufCodecs;
import net.minecraft.network.codec.StreamCodec;
import net.minecraft.network.protocol.common.custom.CustomPacketPayload;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.level.GameRules;
import net.neoforged.bus.api.IEventBus;
import net.neoforged.bus.api.SubscribeEvent;
import net.neoforged.fml.common.EventBusSubscriber;
import net.neoforged.fml.common.Mod;
import net.neoforged.neoforge.event.tick.PlayerTickEvent;
import net.neoforged.neoforge.network.PacketDistributor;
import net.neoforged.neoforge.network.event.RegisterPayloadHandlersEvent;
import net.neoforged.neoforge.network.handling.IPayloadContext;

@Mod(DarknessSync.MOD_ID)
@EventBusSubscriber(modid = DarknessSync.MOD_ID)
public final class DarknessSync {
    public static final String MOD_ID = "betterdarknesssync";
    private static final GameRules.Key<GameRules.IntegerValue> DARKNESS =
            new GameRules.Key<>("darknessLevel", GameRules.Category.MISC);

    public DarknessSync(IEventBus modBus) {
        modBus.addListener(this::registerPayload);
    }

    private void registerPayload(RegisterPayloadHandlersEvent event) {
        event.registrar("1").playToClient(LevelPayload.TYPE, LevelPayload.CODEC, LevelPayload::handle);
    }

    @SubscribeEvent
    public static void onPlayerTick(PlayerTickEvent.Post event) {
        if (event.getEntity() instanceof ServerPlayer player && player.tickCount % 20 == 0) {
            int level = player.serverLevel().getGameRules().getInt(DARKNESS);
            PacketDistributor.sendToPlayer(player, new LevelPayload(level));
        }
    }

    public record LevelPayload(int level) implements CustomPacketPayload {
        public static final Type<LevelPayload> TYPE =
                new Type<>(ResourceLocation.fromNamespaceAndPath(MOD_ID, "level"));
        public static final StreamCodec<RegistryFriendlyByteBuf, LevelPayload> CODEC =
                StreamCodec.composite(ByteBufCodecs.VAR_INT, LevelPayload::level, LevelPayload::new);

        @Override
        public Type<? extends CustomPacketPayload> type() {
            return TYPE;
        }

        public static void handle(LevelPayload payload, IPayloadContext context) {
            context.enqueueWork(() -> context.player().level().getGameRules()
                    .getRule(DARKNESS).set(payload.level(), null));
        }
    }
}
