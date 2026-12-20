package com.vivideru.sgi.mixin;

import com.vivideru.sgi.diagnostics.StageTrace;
import java.util.concurrent.CompletableFuture;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Coerce;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfoReturnable;

@Mixin(targets = "net.minecraft.world.level.chunk.status.ChunkStatusTasks")
public abstract class StageDiagnosticsMixin {
    @Inject(method = {"generateNoise", "generateSurface", "generateCarvers", "generateFeatures"},
        at = @At("HEAD"), require = 4)
    private static void sgi$beforeStage(@Coerce Object context, @Coerce Object step,
            @Coerce Object cache, @Coerce Object chunk,
            CallbackInfoReturnable<CompletableFuture<Object>> ci) {
        StageTrace.capture("BEFORE", ci.getId(), context, chunk, null);
    }

    @Inject(method = {"generateNoise", "generateSurface", "generateCarvers", "generateFeatures"},
        at = @At("RETURN"), cancellable = true, require = 4)
    private static void sgi$afterStage(@Coerce Object context, @Coerce Object step,
            @Coerce Object cache, @Coerce Object chunk,
            CallbackInfoReturnable<CompletableFuture<Object>> ci) {
        if (!StageTrace.focus(chunk)) return;
        String stage = ci.getId();
        CompletableFuture<Object> future = ci.getReturnValue();
        ci.setReturnValue(future.whenComplete((result, failure) ->
            StageTrace.capture("AFTER", stage, context, result == null ? chunk : result, failure)));
    }
}
