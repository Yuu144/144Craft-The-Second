import java.nio.file.*;
import java.util.*;
import java.util.zip.*;
import org.objectweb.asm.*;
import org.objectweb.asm.tree.*;

// usage: java -cp asm;asm-tree PatchAdAstra.java original.jar patched.jar
// Tier 1-4 rocket tank and launch cost. Tier 5+ (Adastraplanets) keep old values.
public class PatchAdAstra {
    static final String ROCKET = "earth/terrarium/adastra/common/entities/vehicles/Rocket";
    static final String PROPS = ROCKET + "$RocketProperties";
    static final String TIERS = ROCKET + "Tiers";
    static final String VITEM = "earth/terrarium/adastra/common/items/vehicles/VehicleItem";
    static final String CFG = "earth/terrarium/adastra/common/config/AdAstraConfig";
    static final long[] TANK = {5000, 5000, 6000, 7000};
    static final long[] COST = {4000, 5000, 6000, 7000};

    public static void main(String[] a) throws Exception {
        Path orig = Path.of(a[0]), out = Path.of(a[1]);
        try (ZipFile zf = new ZipFile(orig.toFile());
             ZipOutputStream zo = new ZipOutputStream(Files.newOutputStream(out))) {
            for (Enumeration<? extends ZipEntry> en = zf.entries(); en.hasMoreElements();) {
                ZipEntry e = en.nextElement();
                byte[] data = zf.getInputStream(e).readAllBytes();
                if (e.getName().equals(ROCKET + ".class")) data = patch(data);
                else if (e.getName().equals(VITEM + ".class")) data = patchItem(data);
                ZipEntry ne = new ZipEntry(e.getName());
                ne.setTime(e.getTime());
                zo.putNextEntry(ne);
                zo.write(data);
                zo.closeEntry();
            }
            ZipEntry he = new ZipEntry(TIERS + ".class");
            he.setTime(0);
            zo.putNextEntry(he);
            zo.write(helper());
            zo.closeEntry();
        }
    }

    static byte[] helper() {
        ClassWriter cw = new ClassWriter(ClassWriter.COMPUTE_FRAMES | ClassWriter.COMPUTE_MAXS);
        cw.visit(Opcodes.V17, Opcodes.ACC_PUBLIC | Opcodes.ACC_FINAL | Opcodes.ACC_SUPER, TIERS, null, "java/lang/Object", null);
        // capacity
        MethodVisitor m = cw.visitMethod(Opcodes.ACC_PUBLIC | Opcodes.ACC_STATIC, "capacity", "(L" + PROPS + ";)J", null, null);
        m.visitCode();
        Label def = new Label();
        Label[] t = {new Label(), new Label(), new Label(), new Label()};
        m.visitVarInsn(Opcodes.ALOAD, 0);
        m.visitJumpInsn(Opcodes.IFNULL, def);
        m.visitVarInsn(Opcodes.ALOAD, 0);
        m.visitMethodInsn(Opcodes.INVOKEVIRTUAL, PROPS, "tier", "()I", false);
        m.visitTableSwitchInsn(1, 4, def, t);
        for (int i = 0; i < 4; i++) {
            m.visitLabel(t[i]);
            m.visitLdcInsn(TANK[i]);
            m.visitInsn(Opcodes.LRETURN);
        }
        m.visitLabel(def);
        m.visitLdcInsn(3000L);
        m.visitInsn(Opcodes.LRETURN);
        m.visitMaxs(0, 0);
        m.visitEnd();
        // itemCapacity
        m = cw.visitMethod(Opcodes.ACC_PUBLIC | Opcodes.ACC_STATIC, "itemCapacity", "(Ljava/lang/Object;)J", null, null);
        m.visitCode();
        m.visitFieldInsn(Opcodes.GETSTATIC, ROCKET, "ROCKET_TO_PROPERTIES", "Ljava/util/Map;");
        m.visitVarInsn(Opcodes.ALOAD, 0);
        m.visitMethodInsn(Opcodes.INVOKEINTERFACE, "java/util/Map", "get", "(Ljava/lang/Object;)Ljava/lang/Object;", true);
        m.visitTypeInsn(Opcodes.CHECKCAST, PROPS);
        m.visitMethodInsn(Opcodes.INVOKESTATIC, TIERS, "capacity", "(L" + PROPS + ";)J", false);
        m.visitInsn(Opcodes.LRETURN);
        m.visitMaxs(0, 0);
        m.visitEnd();
        // cost
        m = cw.visitMethod(Opcodes.ACC_PUBLIC | Opcodes.ACC_STATIC, "cost", "(L" + PROPS + ";Z)J", null, null);
        m.visitCode();
        Label cfg = new Label(), end = new Label(), ret = new Label(), full = new Label();
        Label[] c = {new Label(), new Label(), new Label(), new Label()};
        m.visitVarInsn(Opcodes.ALOAD, 0);
        m.visitJumpInsn(Opcodes.IFNULL, cfg);
        m.visitVarInsn(Opcodes.ALOAD, 0);
        m.visitMethodInsn(Opcodes.INVOKEVIRTUAL, PROPS, "tier", "()I", false);
        m.visitTableSwitchInsn(1, 4, cfg, c);
        for (int i = 0; i < 4; i++) {
            m.visitLabel(c[i]);
            m.visitLdcInsn(COST[i]);
            m.visitJumpInsn(Opcodes.GOTO, end);
        }
        m.visitLabel(end);
        m.visitVarInsn(Opcodes.ILOAD, 1);
        m.visitJumpInsn(Opcodes.IFEQ, ret);
        m.visitLdcInsn(2L);
        m.visitInsn(Opcodes.LDIV);
        m.visitLabel(ret);
        m.visitInsn(Opcodes.LRETURN);
        m.visitLabel(cfg);
        m.visitVarInsn(Opcodes.ILOAD, 1);
        m.visitJumpInsn(Opcodes.IFEQ, full);
        m.visitFieldInsn(Opcodes.GETSTATIC, CFG, "launchEfficientFuelCost", "I");
        m.visitInsn(Opcodes.I2L);
        m.visitInsn(Opcodes.LRETURN);
        m.visitLabel(full);
        m.visitFieldInsn(Opcodes.GETSTATIC, CFG, "launchFuelCost", "I");
        m.visitInsn(Opcodes.I2L);
        m.visitInsn(Opcodes.LRETURN);
        m.visitMaxs(0, 0);
        m.visitEnd();
        cw.visitEnd();
        return cw.toByteArray();
    }

    // item form tank: VehicleItem.getFluids
    static byte[] patchItem(byte[] in) {
        ClassNode cn = new ClassNode();
        new ClassReader(in).accept(cn, 0);
        int n3 = 0;
        for (MethodNode m : cn.methods) {
            if (!m.name.equals("getFluids")) continue;
            for (AbstractInsnNode n : m.instructions.toArray()) {
                if (n instanceof LdcInsnNode l && l.cst instanceof Long v && v == 3000L) {
                    InsnList il = new InsnList();
                    il.add(new VarInsnNode(Opcodes.ALOAD, 0));
                    il.add(new MethodInsnNode(Opcodes.INVOKEVIRTUAL, VITEM, "type", "()Lnet/minecraft/world/entity/EntityType;", false));
                    il.add(new MethodInsnNode(Opcodes.INVOKESTATIC, TIERS, "itemCapacity", "(Ljava/lang/Object;)J", false));
                    m.instructions.insert(n, il);
                    m.instructions.remove(n);
                    n3++;
                }
            }
        }
        if (n3 != 1) throw new IllegalStateException("item patch count " + n3);
        ClassWriter cw = new ClassWriter(ClassWriter.COMPUTE_MAXS);
        cn.accept(cw);
        return cw.toByteArray();
    }

    static byte[] patch(byte[] in) {
        ClassNode cn = new ClassNode();
        new ClassReader(in).accept(cn, 0);
        int cap = 0, cost = 0;
        for (MethodNode m : cn.methods) {
            if (m.name.equals("<init>") && m.desc.endsWith("L" + PROPS + ";)V") && m.desc.startsWith("(Lnet/minecraft/world/entity/EntityType;")) {
                for (AbstractInsnNode n : m.instructions.toArray()) {
                    if (n instanceof LdcInsnNode l && l.cst instanceof Long v && v == 3000L) {
                        InsnList il = new InsnList();
                        il.add(new VarInsnNode(Opcodes.ALOAD, 3));
                        il.add(new MethodInsnNode(Opcodes.INVOKESTATIC, TIERS, "capacity", "(L" + PROPS + ";)J", false));
                        m.instructions.insert(n, il);
                        m.instructions.remove(n);
                        cap++;
                    }
                }
            }
            if (m.name.equals("consumeFuel") && m.desc.equals("(Z)Z")) {
                for (AbstractInsnNode n : m.instructions.toArray()) {
                    if (n instanceof FieldInsnNode f && f.getOpcode() == Opcodes.GETSTATIC && f.owner.equals(CFG)
                        && (f.name.equals("launchFuelCost") || f.name.equals("launchEfficientFuelCost"))) {
                        AbstractInsnNode i2l = f.getNext();
                        if (i2l.getOpcode() != Opcodes.I2L) throw new IllegalStateException("no i2l");
                        InsnList il = new InsnList();
                        il.add(new VarInsnNode(Opcodes.ALOAD, 0));
                        il.add(new FieldInsnNode(Opcodes.GETFIELD, ROCKET, "properties", "L" + PROPS + ";"));
                        il.add(new InsnNode(f.name.equals("launchEfficientFuelCost") ? Opcodes.ICONST_1 : Opcodes.ICONST_0));
                        il.add(new MethodInsnNode(Opcodes.INVOKESTATIC, TIERS, "cost", "(L" + PROPS + ";Z)J", false));
                        m.instructions.insert(n, il);
                        m.instructions.remove(i2l);
                        m.instructions.remove(n);
                        cost++;
                    }
                }
            }
        }
        if (cap != 1 || cost != 2) throw new IllegalStateException("unexpected patch count cap=" + cap + " cost=" + cost);
        ClassWriter cw = new ClassWriter(ClassWriter.COMPUTE_MAXS);
        cn.accept(cw);
        return cw.toByteArray();
    }
}
