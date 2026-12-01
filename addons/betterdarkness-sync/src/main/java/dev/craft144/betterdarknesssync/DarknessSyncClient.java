package dev.craft144.betterdarknesssync;

import com.example.betterdarkness.BetterDarknessConfig;
import net.minecraft.client.Minecraft;
import net.neoforged.api.distmarker.Dist;
import net.neoforged.bus.api.EventPriority;
import net.neoforged.bus.api.SubscribeEvent;
import net.neoforged.fml.common.EventBusSubscriber;
import net.neoforged.neoforge.client.event.ClientTickEvent;

@EventBusSubscriber(modid = DarknessSync.MOD_ID, value = Dist.CLIENT)
public final class DarknessSyncClient {
    private DarknessSyncClient() {}

    @SubscribeEvent(priority = EventPriority.HIGHEST)
    public static void onClientTick(ClientTickEvent.Pre event) {
        if (Minecraft.getInstance().level != null && !BetterDarknessConfig.USE_GAMERULE.get()) {
            BetterDarknessConfig.USE_GAMERULE.set(true);
        }
    }
}
