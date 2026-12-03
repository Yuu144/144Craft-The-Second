package dev.craft144.betterdarknesssync.mixin;

import com.example.betterdarkness.client.BetterDarknessClientEvents;
import net.minecraft.client.Minecraft;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfoReturnable;

/** Darkens caves only: ignores time of day and weather, and skips dimensions without sky light. */
@Mixin(value = BetterDarknessClientEvents.class, remap = false)
public abstract class BetterDarknessCavesMixin {
    @Inject(method = "computeEffectiveLightFraction", at = @At("HEAD"), cancellable = true, remap = false)
    private static void caveLight(Minecraft mc, int sky, int block, CallbackInfoReturnable<Double> cir) {
        if (!mc.level.dimensionType().hasSkyLight()) {
            cir.setReturnValue(1.0D);
            return;
        }
        cir.setReturnValue(Math.max(sky, block) / 15.0D);
    }
}
