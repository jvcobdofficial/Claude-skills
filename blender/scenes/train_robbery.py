"""Great Train Robbery, Bridego Bridge, 8 Aug 1963 ~03:15 - noir 3D scene (Blender 5.3, EEVEE).
Art direction: arjun988 noir-style (hard motivated key, negative fill, fog shafts, wet ground, limited colour) +
character-artist (7.5-head proportions, costume readable in silhouette, clothing as separate meshes).
Facts used: Class 40 D326 in BR green; maroon TPO coaches, HVP coach behind the loco; robbers in helmets,
knit ski masks and gloves (Britannica/Time); ex-army Austin Loadstar lorry + two Land Rovers plated BMG 757A;
girder bridge over a narrow lane on an embankment near Ledburn; white sheet on poles marked the stop.
Run: blender -b -P train_robbery.py -- <out_dir>"""
import bpy, math, sys, os, random
from mathutils import Vector
random.seed(11)
OUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "/tmp"
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene


def mat(name, col, rough=0.6, metal=0.0, emit=None, strength=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*col, 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    if emit: b.inputs["Emission Color"].default_value = (*emit, 1); b.inputs["Emission Strength"].default_value = strength
    return m


def finish(o, m, smooth=False, bevel=0.0, name=None):
    if name: o.name = name
    if bevel: md = o.modifiers.new("bev", "BEVEL"); md.width = bevel; md.segments = 3
    if smooth: bpy.ops.object.shade_smooth()
    o.data.materials.append(m); return o


def box(name, loc, size, m, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(location=loc); o = bpy.context.object
    o.scale = (size[0] / 2, size[1] / 2, size[2] / 2); bpy.ops.object.transform_apply(scale=True); return finish(o, m, False, bevel, name)


def cyl(name, loc, r, d, m, rot=(0, 0, 0), r2=None, verts=24):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(location=loc, radius=r, depth=d, rotation=rot, vertices=verts)
    else: bpy.ops.mesh.primitive_cone_add(location=loc, radius1=r, radius2=r2, depth=d, rotation=rot, vertices=verts)
    return finish(bpy.context.object, m, True, 0, name)


def ball(name, loc, r, m, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(location=loc, radius=r, segments=32, ring_count=16); o = bpy.context.object; o.scale = scale
    return finish(o, m, True, 0, name)


def limb(name, a, b, r, m, r2=None):
    a, b = Vector(a), Vector(b); d = b - a
    bpy.ops.mesh.primitive_cone_add(radius1=r, radius2=r2 or r * 0.85, depth=d.length, vertices=16, location=(a + b) / 2)
    o = bpy.context.object; o.rotation_euler = d.to_track_quat("Z", "Y").to_euler(); finish(o, m, True, 0, name)
    ball(name + "_joint", b, (r2 or r * 0.85) * 1.02, m); return o


GRASS = mat("grass", (0.018, 0.022, 0.02), 0.95); BALLAST = mat("ballast", (0.07, 0.068, 0.065), 1.0); STEEL = mat("rail", (0.55, 0.55, 0.58), 0.25, 1.0)
WOOD = mat("sleeper", (0.05, 0.04, 0.035), 0.9); LOCO = mat("br_green", (0.03, 0.09, 0.055), 0.35, 0.15); WARN = mat("warning_panel", (0.55, 0.45, 0.08), 0.5)
MAROON = mat("tpo_maroon", (0.13, 0.025, 0.03), 0.35, 0.1); ROOF = mat("roof", (0.03, 0.03, 0.03), 0.5); BLACK = mat("black", (0.012, 0.012, 0.012), 0.45)
WIN = mat("window_glow", (1, 0.75, 0.45), 0.3, 0, (1, 0.7, 0.38), 4.0); HEAD = mat("headlamp", (1, 0.95, 0.8), 0.2, 0, (1, 0.95, 0.85), 60.0)
STEELG = mat("girder", (0.12, 0.12, 0.13), 0.55, 0.6); BRICK = mat("brick", (0.11, 0.06, 0.05), 0.9)
WET = mat("wet_lane", (0.02, 0.02, 0.022), 0.06, 0.0)
ARMY = mat("army_green", (0.05, 0.06, 0.04), 0.7); ROVER = mat("rover_green", (0.06, 0.07, 0.055), 0.5)
REDL = mat("signal_red", (1, 0.03, 0.02), 0.3, 0, (1, 0.04, 0.02), 80.0); OFFL = mat("lamp_off", (0.03, 0.04, 0.03), 0.3)
KNIT = mat("knit_mask", (0.025, 0.025, 0.028), 1.0); HELM = mat("helmet", (0.05, 0.055, 0.05), 0.35, 0.3); EYE = mat("eye_skin", (0.35, 0.25, 0.2), 0.5)
JACKET = mat("jacket", (0.035, 0.035, 0.04), 0.85); TROUSER = mat("trousers", (0.025, 0.025, 0.03), 0.85); GLOVE = mat("glove", (0.015, 0.015, 0.015), 0.4)
BOOT = mat("boot", (0.01, 0.01, 0.01), 0.3); SACK = mat("gpo_sack", (0.32, 0.29, 0.24), 0.95); SHEET = mat("white_sheet", (0.85, 0.85, 0.83), 0.8)
TREE = mat("tree", (0.008, 0.012, 0.01), 1.0); PLATE = mat("plate", (0.9, 0.9, 0.9), 0.4)

TOP = 5.0
bpy.ops.mesh.primitive_plane_add(size=500); finish(bpy.context.object, GRASS)
for x0, x1 in ((-200, 18), (26, 220)):
    bpy.ops.mesh.primitive_cube_add(); e = bpy.context.object; e.name = "embankment"
    e.scale = ((x1 - x0) / 2, 9, TOP / 2); e.location = ((x0 + x1) / 2, 0, TOP / 2); bpy.ops.object.transform_apply(scale=True)
    for v in e.data.vertices:
        if v.co.z > 0.1: v.co.y *= 0.36
    e.data.materials.append(GRASS)
box("lane", (22, 0, 0.015), (6, 500, 0.03), WET)
box("ballast", (10, 0, TOP + 0.15), (420, 3.8, 0.3), BALLAST)
for y in (-0.72, 0.72): box("rail", (10, y, TOP + 0.43), (420, 0.07, 0.15), STEEL)
for i in range(560): box("sleeper", (-200 + i * 0.75, 0, TOP + 0.34), (0.25, 2.5, 0.12), WOOD)
for x in (17.2, 26.8): box("abutment", (x, 0, TOP / 2), (1.6, 7.5, TOP), BRICK, 0.04)
box("deck", (22, 0, TOP - 0.25), (11, 4.6, 0.5), STEELG)
for y in (-2.3, 2.3):
    box("girder", (22, y, TOP + 0.35), (11, 0.12, 1.7), STEELG, 0.01)
    for k in range(9): box("stiffener", (17.2 + k * 1.2, y + (0.08 if y > 0 else -0.08), TOP + 0.35), (0.08, 0.06, 1.6), STEELG)


def bogie(xc, n):
    box("bogie_frame", (xc, 0, TOP + 0.9), (0.5 * n + 1.8, 2.6, 0.45), BLACK)
    for k in range(n): cyl("wheel", (xc - (n - 1) * 0.55 + k * 1.1, 1.42, TOP + 0.78), 0.5, 0.12, BLACK, (math.pi / 2, 0, 0), verts=32)


def class40(nose):
    L = 21.2; x = nose - L / 2
    box("loco_body", (x, 0, TOP + 2.7), (L - 3.0, 2.8, 3.0), LOCO, 0.1)
    for s in (1, -1):
        n = x + s * (L / 2 - 2.2); box("nose", (n + s * 0.9, 0, TOP + 2.2), (1.8, 2.5, 2.0), LOCO, 0.35)
        box("cab", (n - s * 0.2, 0, TOP + 3.0), (1.5, 2.8, 2.6), LOCO, 0.12)
        box("cab_window", (n + s * 0.56, 0, TOP + 3.55), (0.05, 2.2, 0.7), WIN)
        box("warning_panel", (n + s * 1.81, 0, TOP + 2.2), (0.04, 1.3, 0.8), WARN)
    box("loco_roof", (x, 0, TOP + 4.25), (L - 3.4, 2.5, 0.2), ROOF, 0.08)
    for k in range(10): box("grille", (x - 7 + k * 1.5, 1.41, TOP + 3.3), (0.9, 0.04, 0.5), BLACK)
    box("number_D326", (x + 6.5, 1.42, TOP + 2.0), (1.0, 0.03, 0.22), PLATE)
    ball("headlamp", (nose + 0.05, 0, TOP + 1.6), 0.15, HEAD)
    bogie(x - 6.6, 4); bogie(x + 6.6, 4)


def coach(tail_x, hvp=False):
    L = 17.5; x = tail_x - L / 2
    box("tpo_body", (x, 0, TOP + 2.6), (L, 2.8, 2.8), MAROON, 0.08); box("tpo_roof", (x, 0, TOP + 4.15), (L - 0.2, 2.6, 0.35), ROOF, 0.15)
    for k in range(3 if hvp else 7): box("tpo_window", (x - 6 + k * (6 if hvp else 2), 1.41, TOP + 3.1), (0.8, 0.04, 0.55), WIN)
    if hvp: box("hvp_open_door", (x + 2.5, 1.42, TOP + 2.4), (1.4, 0.05, 2.1), mat("door_interior", (0.6, 0.45, 0.3), 0.6, 0, (1, 0.7, 0.4), 2.5))
    bogie(x - 5.8, 2); bogie(x + 5.8, 2)


NOSE = 30.0
class40(NOSE); coach(NOSE - 21.6, True); coach(NOSE - 39.5)
for y in (2.4, 3.9): cyl("sheet_pole", (33.5, y, TOP + 1.4), 0.05, 2.8, WOOD)
box("white_sheet", (33.5, 3.15, TOP + 2.25), (0.03, 1.5, 1.0), SHEET)
cyl("signal_post", (-60, -2.6, TOP + 3), 0.1, 6, BLACK); box("signal_head", (-60, -2.6, TOP + 6.3), (0.5, 0.6, 1.4), BLACK, 0.05)
ball("signal_red", (-60, -2.28, TOP + 6.65), 0.16, REDL); ball("signal_green_covered", (-60, -2.28, TOP + 6.0), 0.16, OFFL)


def robber(tag, foot, facing, pose, sack=False):
    fx, fy, fz = foot; f = Vector((math.cos(facing), math.sin(facing), 0)); side = Vector((-f.y, f.x, 0))
    P = lambda u, s=0, h=0: Vector((fx, fy, fz)) + f * u + side * s + Vector((0, 0, h))
    kb = 0.12 if pose != "look" else 0.03
    for s in (-0.11, 0.11):
        hip, knee, ank = P(0, s, 0.95), P(kb, s, 0.5), P(0, s, 0.1)
        limb(f"{tag}_thigh", hip, knee, 0.085, TROUSER, 0.07); limb(f"{tag}_shin", knee, ank, 0.07, TROUSER, 0.055)
        b = box(f"{tag}_boot", P(0.07, s, 0.06), (0.28, 0.12, 0.12), BOOT, 0.03); b.rotation_euler[2] = facing
    cyl(f"{tag}_jacket", P(0, 0, 1.22), 0.2, 0.62, JACKET, r2=0.17); ball(f"{tag}_chest", P(0.0, 0, 1.38), 0.21, JACKET, (1, 1.25, 0.8))
    cyl(f"{tag}_jacket_hem", P(0, 0, 0.9), 0.22, 0.2, JACKET, r2=0.2); limb(f"{tag}_neck", P(0, 0, 1.52), P(0, 0, 1.6), 0.06, KNIT)
    head = P(0.01, 0, 1.7); ball(f"{tag}_head", head, 0.115, KNIT, (0.95, 0.85, 1.15))
    for s in (-0.04, 0.04): box(f"{tag}_eyehole", head + f * 0.1 + side * s + Vector((0, 0, 0.02)), (0.02, 0.05, 0.022), EYE)
    ball(f"{tag}_helmet", head + Vector((0, 0, 0.05)), 0.135, HELM, (1, 1, 0.62)); cyl(f"{tag}_helmet_rim", head + Vector((0, 0, 0.01)), 0.15, 0.025, HELM)
    sh = {s: P(0, s * 0.21, 1.45) for s in (-1, 1)}
    if pose == "pass": hands = {s: P(0.42, s * 0.18, 1.35) for s in (-1, 1)}; elbows = {s: P(0.22, s * 0.28, 1.2) for s in (-1, 1)}
    elif pose == "carry": hands = {s: P(0.3, s * 0.12, 1.15) for s in (-1, 1)}; elbows = {s: P(0.1, s * 0.3, 1.1) for s in (-1, 1)}
    else: hands = {-1: P(0.05, -0.3, 0.85), 1: P(0.6, 0.35, 1.5)}; elbows = {-1: P(0.0, -0.3, 1.15), 1: P(0.3, 0.32, 1.48)}
    for s in (-1, 1):
        limb(f"{tag}_upperarm", sh[s], elbows[s], 0.065, JACKET, 0.055); limb(f"{tag}_forearm", elbows[s], hands[s], 0.055, JACKET, 0.045)
        ball(f"{tag}_glove", hands[s], 0.055, GLOVE, (1.2, 0.9, 1))
    if sack:
        u = 0.5 if pose == "pass" else 0.38; sk = ball(f"{tag}_mailbag", P(u, 0, 1.3), 0.3, SACK, (0.85, 0.75, 1.25)); sk.rotation_euler = (0.2, 0.5, facing)
        box(f"{tag}_sack_tie", P(u, 0, 1.68), (0.12, 0.12, 0.08), SACK)


def slope_z(y):
    a = abs(y); return TOP if a <= 3.24 else max(0.0, TOP * (9 - a) / (9 - 3.24))


chain = [(11.0, 3.2), (12.6, 4.6), (14.2, 6.0), (15.8, 7.4), (17.4, 8.8)]
for i, (x, y) in enumerate(chain):
    robber(f"r{i}", (x, y, slope_z(y)), math.radians(-35 if i % 2 else 145), "pass" if i % 3 else "carry", sack=(i % 2 == 0))
robber("look", (25.5, 5.5, slope_z(5.5)), math.radians(200), "look")
for i in range(16): ball("sack_pile", (19.6 + (i % 4) * 0.55, 11.2 + (i // 4) * 0.5, 0.32 + (i // 8) * 0.25), 0.3, SACK, (0.9, 0.8, 1.15))


def loadstar(x, y):
    box("lorry_chassis", (x, y, 0.7), (2.3, 7.6, 0.25), BLACK); box("lorry_bed", (x, y - 1.2, 1.25), (2.4, 5.0, 0.9), ARMY, 0.04)
    bpy.ops.mesh.primitive_cylinder_add(radius=1.2, depth=5.0, location=(x, y - 1.2, 1.7), rotation=(math.pi / 2, 0, 0), vertices=32)
    finish(bpy.context.object, mat("canvas_tilt", (0.07, 0.075, 0.055), 0.95), True, 0, "canvas_tilt")
    box("cab", (x, y + 2.6, 1.55), (2.3, 1.9, 1.7), ARMY, 0.18); box("bonnet", (x, y + 3.9, 1.25), (1.9, 1.2, 1.0), ARMY, 0.2)
    box("cab_glass", (x, y + 3.33, 1.95), (1.9, 0.04, 0.6), mat("glass", (0.03, 0.035, 0.04), 0.05, 0.3))
    for yy in (y - 2.7, y - 1.6, y + 3.5):
        for s in (-1, 1): cyl("tyre", (x + s * 1.05, yy, 0.48), 0.48, 0.32, BLACK, (0, math.pi / 2, 0), verts=32)


def landrover(x, y):
    box("lr_body", (x, y, 1.0), (1.7, 3.6, 0.9), ROVER, 0.06); box("lr_tilt", (x, y - 0.6, 1.75), (1.65, 2.2, 0.7), mat("lr_canvas", (0.08, 0.085, 0.07), 0.9), 0.08)
    box("lr_screen", (x, y + 0.55, 1.75), (1.6, 0.05, 0.6), mat("glass2", (0.03, 0.035, 0.04), 0.05, 0.3))
    box("lr_plate_BMG757A", (x, y + 1.82, 0.7), (0.55, 0.02, 0.13), PLATE)
    for yy in (y - 1.15, y + 1.15):
        for s in (-1, 1): cyl("lr_tyre", (x + s * 0.82, yy, 0.4), 0.4, 0.25, BLACK, (0, math.pi / 2, 0), verts=32)


loadstar(22.0, 14.0); landrover(22.0, 21.5); landrover(22.0, 26.5)
for i in range(90):
    x = random.uniform(-120, 150); y = random.choice([-1, 1]) * random.uniform(16, 90)
    if y > 0 and -10 < x < 55 and y < 40: continue
    h = random.uniform(7, 15); cyl("trunk", (x, y, h * 0.25), 0.3, h * 0.5, TREE); ball("crown", (x, y, h * 0.72), h * 0.33, TREE, (1, 1, 1.25))


def spot(loc, aim, energy, size_deg, col, blend=0.15, radius=0.05):
    bpy.ops.object.light_add(type="SPOT", location=loc); o = bpy.context.object; o.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    d = o.data; d.energy = energy; d.spot_size = math.radians(size_deg); d.spot_blend = blend; d.color = col; d.shadow_soft_size = radius; return o


spot((NOSE + 0.3, 0, TOP + 1.6), (NOSE + 60, 0, TOP - 3), 25000, 28, (1, 0.93, 0.78))
spot((10.9, 2.2, TOP + 2.6), (16, 9, 0.5), 5000, 50, (1, 0.72, 0.42), 0.3, 0.2)
spot((34, 16, 3.0), (15, 6, 3), 12000, 45, (0.75, 0.82, 1.0), 0.7, 0.02)
spot((8, -6, 12), (15, 6, 2), 7000, 35, (0.6, 0.7, 1.0), 0.2, 0.05)
spot((22, 30, 1.2), (22, 12, 1.0), 3000, 25, (1, 0.85, 0.6), 0.2, 0.05)
bpy.ops.object.light_add(type="POINT", location=(-60, -1.9, TOP + 6.6)); r = bpy.context.object.data; r.energy = 400; r.color = (1, 0.06, 0.03)

w = bpy.data.worlds.new("night"); sc.world = w; w.use_nodes = True; nt = w.node_tree
bg = nt.nodes["Background"]; bg.inputs["Color"].default_value = (0.004, 0.006, 0.012, 1); bg.inputs["Strength"].default_value = 1.0
bpy.ops.mesh.primitive_cube_add(location=(20, 0, 10)); fog = bpy.context.object; fog.name = "fog_volume"; fog.scale = (120, 80, 12)
fm = bpy.data.materials.new("fog"); fm.use_nodes = True; fn = fm.node_tree.nodes; fn.remove(fn["Principled BSDF"])
pv = fn.new("ShaderNodeVolumePrincipled"); pv.inputs["Density"].default_value = 0.018; pv.inputs["Anisotropy"].default_value = 0.55
fm.node_tree.links.new(pv.outputs[0], fn["Material Output"].inputs["Volume"]); fog.data.materials.append(fm)

bpy.ops.object.camera_add(location=(31.0, 11.0, 2.0)); cam = bpy.context.object; sc.camera = cam
cam.rotation_euler = (Vector((15.0, 5.5, 3.4)) - cam.location).to_track_quat("-Z", "Y").to_euler(); cam.data.lens = 26
cam.data.dof.use_dof = True; cam.data.dof.focus_distance = 16.5; cam.data.dof.aperture_fstop = 4.0

sc.render.engine = "BLENDER_EEVEE"; sc.render.resolution_x = 1920; sc.render.resolution_y = 1080
for k, v in (("taa_render_samples", 32), ("use_shadows", True), ("volumetric_tile_size", "2"), ("volumetric_samples", 64), ("use_volumetric_shadows", True), ("use_raytracing", True)):
    try: setattr(sc.eevee, k, v)
    except Exception: pass
sc.view_settings.view_transform = "AgX"
looks = bpy.types.ColorManagedViewSettings.bl_rna.properties["look"].enum_items.keys()
sc.view_settings.look = next((l for l in ("AgX - Punchy", "AgX - High Contrast") if l in looks), "None"); sc.view_settings.exposure = 0.0
sc.render.filepath = os.path.join(OUT, "train_robbery_3d.png"); bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "train_robbery_3d.blend"))
print("DONE", sc.render.filepath)
