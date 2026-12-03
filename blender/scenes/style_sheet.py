"""One character (a hat-wearing detective) rendered in 16 arjun988 style skills. blender -b -P style_sheet.py -- <out_dir>
Each style changes proportions (head units), shading (PBR / toon / flat / clay), geometry (smooth / low-poly / voxel),
outline and lighting; pixel/mono/halftone grading is finished in post (style_sheet_grid.py)."""
import bpy, math, sys, os
from mathutils import Vector
OUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "/tmp"; os.makedirs(OUT, exist_ok=True)

STYLES = {  # name: proportions + look
    "realistic":   dict(heads=7.6, shade="pbr", geo="smooth", outline=0, light="studio", pal="real"),
    "stylized":    dict(heads=5.5, shade="pbr", geo="smooth", outline=0, light="warm", pal="bold", chunky=1.25),
    "cartoon":     dict(heads=4.0, shade="toon", geo="smooth", outline=0.025, light="flat", pal="bold", chunky=1.4),
    "chibi":       dict(heads=2.3, shade="toon", geo="smooth", outline=0.02, light="flat", pal="pastel", chunky=1.3),
    "anime":       dict(heads=7.0, shade="toon", geo="smooth", outline=0.012, light="flat", pal="anime", slim=0.8),
    "manga":       dict(heads=7.0, shade="toon", geo="smooth", outline=0.015, light="flat", pal="mono", slim=0.8),
    "comic-book":  dict(heads=7.5, shade="toon", geo="smooth", outline=0.03, light="hard", pal="bold", chunky=1.1),
    "noir":        dict(heads=7.6, shade="pbr", geo="smooth", outline=0, light="noir", pal="mono"),
    "lowpoly":     dict(heads=6.0, shade="flat_lit", geo="lowpoly", outline=0, light="warm", pal="bold"),
    "psx-horror":  dict(heads=7.0, shade="flat_lit", geo="lowpoly", outline=0, light="fog", pal="sick"),
    "voxel":       dict(heads=4.5, shade="flat_lit", geo="voxel", outline=0, light="warm", pal="bold"),
    "stop-motion": dict(heads=4.5, shade="clay", geo="smooth", outline=0, light="warm", pal="clay", chunky=1.35),
    "hand-painted": dict(heads=5.0, shade="toon3", geo="smooth", outline=0, light="warm", pal="painted", chunky=1.2),
    "vector":      dict(heads=5.0, shade="flat", geo="smooth", outline=0.02, light="flat", pal="vector"),
    "horror":      dict(heads=8.2, shade="pbr", geo="smooth", outline=0, light="horror", pal="sick", slim=0.75),
    "pixel-art":   dict(heads=3.5, shade="flat", geo="lowpoly", outline=0, light="flat", pal="bold", chunky=1.3),
}
PAL = {  # coat, hat, skin, trousers, shirt/tie accent, background
    "real": ((0.32, 0.25, 0.17), (0.12, 0.1, 0.08), (0.8, 0.58, 0.45), (0.12, 0.12, 0.14), (0.5, 0.08, 0.08), (0.18, 0.19, 0.21)),
    "bold": ((0.85, 0.55, 0.15), (0.2, 0.15, 0.35), (1.0, 0.72, 0.55), (0.15, 0.2, 0.45), (0.9, 0.15, 0.15), (0.25, 0.55, 0.75)),
    "pastel": ((0.95, 0.75, 0.55), (0.55, 0.45, 0.75), (1.0, 0.82, 0.72), (0.5, 0.6, 0.85), (1.0, 0.5, 0.6), (0.85, 0.9, 1.0)),
    "anime": ((0.25, 0.3, 0.45), (0.15, 0.15, 0.2), (1.0, 0.86, 0.78), (0.18, 0.18, 0.25), (0.8, 0.1, 0.2), (0.75, 0.85, 0.95)),
    "mono": ((0.3, 0.3, 0.3), (0.08, 0.08, 0.08), (0.75, 0.75, 0.75), (0.12, 0.12, 0.12), (0.5, 0.5, 0.5), (0.05, 0.05, 0.06)),
    "sick": ((0.22, 0.24, 0.18), (0.08, 0.08, 0.07), (0.62, 0.62, 0.52), (0.1, 0.1, 0.1), (0.3, 0.05, 0.05), (0.08, 0.09, 0.08)),
    "clay": ((0.75, 0.4, 0.2), (0.3, 0.2, 0.15), (0.95, 0.7, 0.55), (0.25, 0.35, 0.55), (0.85, 0.2, 0.2), (0.85, 0.78, 0.65)),
    "painted": ((0.6, 0.38, 0.25), (0.25, 0.2, 0.35), (0.95, 0.75, 0.6), (0.25, 0.3, 0.45), (0.75, 0.25, 0.2), (0.55, 0.7, 0.6)),
    "vector": ((0.98, 0.78, 0.2), (0.1, 0.12, 0.2), (1.0, 0.8, 0.65), (0.15, 0.4, 0.8), (0.95, 0.25, 0.3), (0.95, 0.95, 0.92)),
}


def build(style):
    S = STYLES[style]; c = PAL[S["pal"]]; bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    H = 1.15 if S["heads"] < 3 else 1.8; hu = H / S["heads"]; chunk = S.get("chunky", 1.0) * S.get("slim", 1.0); R = hu * 0.5
    mats = {}

    def M(name, col):
        if name in mats: return mats[name]
        m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nodes = nt.nodes; b = nodes["Principled BSDF"]; out = nodes["Material Output"]
        b.inputs["Base Color"].default_value = (*col, 1); b.inputs["Roughness"].default_value = 0.55
        sh = S["shade"]
        if sh in ("toon", "toon3"):  # cel shading: diffuse -> shader to RGB -> constant ramp * base colour
            d = nodes.new("ShaderNodeBsdfDiffuse"); s2r = nodes.new("ShaderNodeShaderToRGB"); ramp = nodes.new("ShaderNodeValToRGB"); mix = nodes.new("ShaderNodeMix"); em = nodes.new("ShaderNodeEmission")
            mix.data_type = "RGBA"; mix.blend_type = "MULTIPLY"; mix.inputs[0].default_value = 1.0
            ramp.color_ramp.interpolation = "CONSTANT" if sh == "toon" else "EASE"
            ramp.color_ramp.elements[0].color = (0.45, 0.45, 0.55, 1); ramp.color_ramp.elements[1].position = 0.25 if sh == "toon" else 0.45; ramp.color_ramp.elements[1].color = (1, 1, 1, 1)
            nt.links.new(d.outputs[0], s2r.inputs[0]); nt.links.new(s2r.outputs[0], ramp.inputs[0]); nt.links.new(ramp.outputs[0], mix.inputs[6]); mix.inputs[7].default_value = (*col, 1)
            nt.links.new(mix.outputs[2], em.inputs[0]); nt.links.new(em.outputs[0], out.inputs[0])
        elif sh == "flat":
            em = nodes.new("ShaderNodeEmission"); em.inputs[0].default_value = (*col, 1); nt.links.new(em.outputs[0], out.inputs[0])
        elif sh == "flat_lit":
            b.inputs["Roughness"].default_value = 1.0
        elif sh == "clay":  # bumpy, slightly translucent plasticine
            b.inputs["Roughness"].default_value = 0.4; b.inputs["Subsurface Weight"].default_value = 0.25
            n = nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 60; bump = nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.25
            nt.links.new(n.outputs[0], bump.inputs["Height"]); nt.links.new(bump.outputs[0], b.inputs["Normal"])
        mats[name] = m; return m

    def fin(o, m, sub=True):
        bpy.context.view_layer.objects.active = o; o.select_set(True)
        if S["geo"] == "smooth" and not sub:
            bpy.ops.object.shade_smooth()
        elif S["geo"] == "smooth":
            md = o.modifiers.new("sub", "SUBSURF"); md.levels = md.render_levels = 1; bpy.ops.object.shade_smooth()
        elif S["geo"] == "lowpoly":
            md = o.modifiers.new("dec", "DECIMATE"); md.ratio = 0.25
        elif S["geo"] == "voxel":
            md = o.modifiers.new("vox", "REMESH"); md.mode = "BLOCKS"; md.octree_depth = 5; md.scale = 0.9
        o.data.materials.append(m)
        if S["outline"]:  # inverted-hull outline
            ol = M("outline", (0, 0, 0)); o.data.materials.append(ol); md = o.modifiers.new("ol", "SOLIDIFY"); md.thickness = -S["outline"]; md.use_flip_normals = True; md.material_offset = 1
            ol.use_backface_culling = True; ol.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0, 0, 0, 1)
            if S["shade"] in ("toon", "toon3", "flat"):
                ol.node_tree.nodes["Principled BSDF"].inputs["Emission Color"].default_value = (0, 0, 0, 1)
        o.select_set(False); return o

    def blob(loc, r, m, sc=(1, 1, 1)):
        bpy.ops.mesh.primitive_uv_sphere_add(location=loc, radius=r, segments=24, ring_count=12); o = bpy.context.object; o.scale = sc; bpy.ops.object.transform_apply(scale=True); return fin(o, m)

    def seg(a, b, r, m, r2=None):
        a, b = Vector(a), Vector(b); d = b - a
        bpy.ops.mesh.primitive_cone_add(radius1=r, radius2=r2 or r * 0.85, depth=d.length, vertices=24, location=(a + b) / 2)
        o = bpy.context.object; o.rotation_euler = d.to_track_quat("Z", "Y").to_euler(); fin(o, m, False); blob(b, (r2 or r * 0.85), m)

    coat, hat, skin, trou, acc = M("coat", c[0]), M("hat", c[1]), M("skin", c[2]), M("trousers", c[3]), M("accent", c[4])
    eye = M("eye", (0.02, 0.02, 0.03)); white = M("eyewhite", (0.95, 0.95, 0.95))
    leg_len = max(0.35, H - 3.6 * hu); hip = leg_len; shoulder = hip + 2.0 * hu * 0.95; neck = shoulder + 0.15 * hu; head_c = neck + R * 1.05
    lw = 0.06 * chunk * (1.4 if S["heads"] < 3 else 1.0)
    for s in (-1, 1):  # legs + shoes
        seg((s * 0.1 * chunk, 0, hip), (s * 0.1 * chunk, 0.02, hip * 0.5), lw * 1.1, trou); seg((s * 0.1 * chunk, 0.02, hip * 0.5), (s * 0.1 * chunk, 0, 0.06), lw, trou)
        blob((s * 0.1 * chunk, -0.05, 0.05), lw * 1.4, hat, (1, 1.8, 0.6))
    torso_h = shoulder - hip  # trench coat body + flared skirt
    bpy.ops.mesh.primitive_cone_add(radius1=0.21 * chunk * (1.3 if S["heads"] < 3 else 1), radius2=0.16 * chunk, depth=torso_h * 1.25, vertices=24, location=(0, 0, hip - torso_h * 0.05 + torso_h * 0.5)); fin(bpy.context.object, coat, False)
    blob((0, 0, shoulder - 0.05 * hu), 0.18 * chunk, coat, (1.15, 0.85, 0.6))
    bpy.ops.mesh.primitive_cube_add(location=(0, -0.15 * chunk, shoulder - torso_h * 0.3)); t = bpy.context.object; t.scale = (0.03, 0.01, torso_h * 0.25); bpy.ops.object.transform_apply(scale=True); fin(t, acc, False)
    for s in (-1, 1):  # arms: right hand on hip, left holding a magnifier up
        sh = Vector((s * 0.2 * chunk, 0, shoulder - 0.05))
        if s > 0: el, hd = sh + Vector((0.12, 0.05, -torso_h * 0.4)), sh + Vector((0.02, -0.05, -torso_h * 0.65))
        else: el, hd = sh + Vector((-0.12, -0.12, -torso_h * 0.3)), sh + Vector((-0.08, -0.28, -torso_h * 0.05))
        seg(sh, el, lw * 0.95, coat); seg(el, hd, lw * 0.85, coat); blob(hd, lw * 0.95, skin)
        if s < 0:
            bpy.ops.mesh.primitive_torus_add(location=hd + Vector((0, -0.05, 0.12)), major_radius=0.07 * chunk, minor_radius=0.012, rotation=(math.pi / 2, 0, 0)); fin(bpy.context.object, hat, False)
    blob((0, 0, neck), R * 0.35, skin)
    blob((0, 0, head_c), R, skin, (0.92, 0.95, 1.05))
    big = S["heads"] < 4.5 or style in ("anime", "manga")
    er = R * (0.2 if big else 0.1)
    for s in (-1, 1):
        blob((s * R * 0.35, -R * 0.86, head_c + R * 0.08), er, white, (1, 0.5, 1.2 if big else 1)); blob((s * R * 0.35, -R * 0.92, head_c + R * 0.06), er * 0.55, eye, (1, 0.5, 1.2 if big else 1))
    blob((0, -R * 0.98, head_c - R * 0.12), R * 0.12, skin)
    bpy.ops.mesh.primitive_cylinder_add(location=(0, 0, head_c + R * 0.62), radius=R * 1.55, depth=R * 0.08, vertices=32); fin(bpy.context.object, hat, False)  # fedora brim
    bpy.ops.mesh.primitive_cone_add(location=(0, 0, head_c + R * 0.95), radius1=R * 0.95, radius2=R * 0.8, depth=R * 0.65, vertices=32); fin(bpy.context.object, hat, False)
    bpy.ops.mesh.primitive_cylinder_add(location=(0, 0, head_c + R * 0.72), radius=R * 0.97, depth=R * 0.12, vertices=32); fin(bpy.context.object, acc, False)
    # ground + backdrop + lights
    bg = c[5]; bpy.ops.mesh.primitive_plane_add(size=30); fl = bpy.context.object; fl.data.materials.append(M("floor", tuple(v * 0.8 for v in bg)))
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs["Color"].default_value = (*bg, 1)
    L = S["light"]

    def light(kind, loc, energy, col=(1, 1, 1), size=1.0, aim=(0, 0, 1.0)):
        bpy.ops.object.light_add(type=kind, location=loc); o = bpy.context.object; o.data.energy = energy; o.data.color = col
        if kind == "AREA": o.data.size = size
        if kind == "SPOT": o.data.spot_size = math.radians(30); o.data.spot_blend = 0.1; o.data.shadow_soft_size = 0.02
        o.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    if L in ("studio", "warm", "flat", "hard"):
        light("AREA", (2, -3, 3.5), 400 if L != "hard" else 700, (1, 0.95, 0.88) if L != "warm" else (1, 0.85, 0.7), 2.5 if L != "hard" else 0.3); light("AREA", (-3, -2, 2), 120, (0.8, 0.88, 1), 3); light("AREA", (0, 3, 3), 200, (1, 1, 1), 2)
    elif L == "noir":
        light("SPOT", (2.5, -2.5, 3.5), 2500, (1, 0.97, 0.9)); light("AREA", (-1.5, 2.5, 2.5), 300, (0.7, 0.8, 1), 0.5)
    elif L == "fog":
        light("POINT", (0.8, -1.6, 1.6), 220, (0.85, 0.9, 0.7)); light("AREA", (0, 2.5, 2.5), 80, (0.6, 0.7, 0.6), 2); w.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.6
    elif L == "horror":
        light("SPOT", (0.1, -0.6, -0.2), 600, (0.75, 0.85, 1.0), aim=(0, 0, 1.6)); light("AREA", (0, 2, 2.5), 60, (0.5, 0.6, 0.7), 1)
    if L in ("fog", "horror", "noir"):
        bpy.ops.mesh.primitive_cube_add(location=(0, 0, 2), size=12); f = bpy.context.object; fm = bpy.data.materials.new("fog"); fm.use_nodes = True
        n = fm.node_tree.nodes; n.remove(n["Principled BSDF"]); v = n.new("ShaderNodeVolumePrincipled"); v.inputs["Density"].default_value = 0.025 if L == "fog" else 0.03
        fm.node_tree.links.new(v.outputs[0], n["Material Output"].inputs["Volume"]); f.data.materials.append(fm)
    # camera (isometric-ish orthographic for voxel/pixel/lowpoly, perspective otherwise)
    bpy.ops.object.camera_add(location=(2.2, -4.6, 1.6)); cam = bpy.context.object; sc.camera = cam
    cam.rotation_euler = (Vector((0, 0, H * 0.52)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    if style in ("voxel", "pixel-art", "lowpoly"): cam.data.type = "ORTHO"; cam.data.ortho_scale = 2.3
    else: cam.data.lens = 55
    sc.render.engine = "BLENDER_EEVEE"; sc.render.resolution_x = 600; sc.render.resolution_y = 720; sc.render.film_transparent = False
    try: sc.eevee.taa_render_samples = 16
    except Exception: pass
    sc.view_settings.view_transform = "Standard" if S["shade"] in ("toon", "toon3", "flat") else "AgX"
    sc.render.filepath = os.path.join(OUT, f"{style}.png"); bpy.ops.render.render(write_still=True); print("rendered", style)


for st in (sys.argv[sys.argv.index("--") + 2:] if len(sys.argv) > sys.argv.index("--") + 2 else STYLES):
    build(st)
