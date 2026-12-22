"""Builds HELION in 3D from helion_turnaround_v11.png.

Run: blender -b --factory-startup -P build_helion.py
Sheet scale: ground y=1000px, hair top y=208px -> 1.30 m. Front faces -Y.
"""
import bmesh
import bpy
import math
import os
import random
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
S = 1.30 / 792
Z = lambda y: (1000 - y) * S          # sheet pixel row -> metres
X = lambda x: (x - 300) * S           # front-view pixel column -> metres
random.seed(11)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
col = bpy.data.collections.new("HELION")
scene.collection.children.link(col)

HEAD_C = Vector((0, 0, Z(391)))
HEAD_R = Vector((0.189, 0.172, 0.207))


# ---------- materials ----------
def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]


def material(name, a, b=None, rough=.8, metal=0, stripes=0, thin=.5, noise=14):
    """Base colour a, with either UV stripes or soft noise of colour b."""
    m = bpy.data.materials.new("H_" + name)
    m.use_nodes = True
    nt = m.node_tree
    p = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    p.inputs["Roughness"].default_value = rough
    p.inputs["Metallic"].default_value = metal
    p.inputs["Base Color"].default_value = lin(a)
    if b:
        tc, ramp = nt.nodes.new("ShaderNodeTexCoord"), nt.nodes.new("ShaderNodeValToRGB")
        if stripes:
            sep, mul, fr = (nt.nodes.new(t) for t in ("ShaderNodeSeparateXYZ", "ShaderNodeMath", "ShaderNodeMath"))
            mul.operation, fr.operation = "MULTIPLY", "FRACT"
            mul.inputs[1].default_value = stripes
            nt.links.new(tc.outputs["UV"], sep.inputs[0])
            nt.links.new(sep.outputs[0], mul.inputs[0])
            nt.links.new(mul.outputs[0], fr.inputs[0])
            nt.links.new(fr.outputs[0], ramp.inputs[0])
            pos = (thin, thin + .04)
        else:
            nz = nt.nodes.new("ShaderNodeTexNoise")
            nz.inputs["Scale"].default_value = noise
            nz.inputs["Detail"].default_value = 5
            nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
            nt.links.new(nz.outputs[0], ramp.inputs[0])
            pos = (.38, .68)
        for e, q, c in zip(ramp.color_ramp.elements, pos, (a, b)):
            e.position, e.color = q, lin(c)
        nt.links.new(ramp.outputs[0], p.inputs["Base Color"])
    return m


def ink_material():
    """Inverted-hull outline: only camera rays hitting the far side of the hull see ink."""
    m = bpy.data.materials.new("H_ink")
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out, mix, tr, em, geo, lp, inv, mx = (nt.nodes.new(t) for t in (
        "ShaderNodeOutputMaterial", "ShaderNodeMixShader", "ShaderNodeBsdfTransparent", "ShaderNodeEmission",
        "ShaderNodeNewGeometry", "ShaderNodeLightPath", "ShaderNodeMath", "ShaderNodeMath"))
    em.inputs[0].default_value = lin("#2a1c10")
    em.inputs[1].default_value = .6
    inv.operation, mx.operation = "SUBTRACT", "MULTIPLY"
    inv.inputs[0].default_value = 1
    nt.links.new(geo.outputs["Backfacing"], inv.inputs[1])
    nt.links.new(inv.outputs[0], mx.inputs[0])
    nt.links.new(lp.outputs["Is Camera Ray"], mx.inputs[1])
    nt.links.new(mx.outputs[0], mix.inputs[0])
    nt.links.new(tr.outputs[0], mix.inputs[1])
    nt.links.new(em.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs[0])
    m.use_backface_culling = True
    return m


INK = ink_material()
SKIN = material("skin", "#ecc9a3", "#e2b58c", .6, noise=6)
SKIN.node_tree.nodes["Principled BSDF"].inputs["Subsurface Weight"].default_value = .08
HAIR = [material("hair", "#cfa76a", "#dcb676", .65), material("hairL", "#ecd09a", "#e0be80", .6), material("hairD", "#bd9355", "#a67e45", .7)]
COAT = material("coat", "#70522b", "#5a4022", .95)
COATL = material("coatL", "#92733f", "#7f6236", .95)
SWEATER = material("sweater", "#a7835c", "#7f6040", .95, stripes=44, thin=.72)
NECK = material("neck", "#b08f66", "#9a7a54", .95)
TROU = material("trousers", "#3a2c22", "#8c8070", .9, stripes=7, thin=.93)
SHOE = material("shoe", "#2a2019", rough=.35)
BELT = material("belt", "#2c2017", rough=.5)
BRASS = material("brass", "#b08a48", rough=.35, metal=1)
GOG = material("goggle", "#5c4630", rough=.4, metal=.3)
LENS = material("lens", "#120d09", rough=.06)
PUPIL = material("pupil", "#000000", rough=.3)
TIE = material("tie", "#15110e", rough=.7)


# ---------- mesh helpers ----------
def finish(name, verts, faces, mat, bone, uvs=None, ink=.0032, sub=0, solid=0, smooth=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], faces)
    if uvs:
        lay = me.uv_layers.new()
        for poly in me.polygons:
            us = [uvs[me.loops[i].vertex_index] for i in poly.loop_indices]
            wrap = max(u for u, _ in us) - min(u for u, _ in us) > .5
            for i, (u, v) in zip(poly.loop_indices, us):
                lay.data[i].uv = (u + 1 if wrap and u < .5 else u, v)
    bm = bmesh.new()
    bm.from_mesh(me)
    if not solid:
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new("H_" + name, me)
    col.objects.link(ob)
    me.materials.append(mat)
    me.materials.append(INK)
    for p in me.polygons:
        p.use_smooth = smooth
    # weights: a bone name, or a function vertex -> {bone: weight}
    for i, v in enumerate(me.vertices):
        w = bone(v.co) if callable(bone) else {bone: 1}
        for b, k in w.items():
            if k > .001:
                (ob.vertex_groups.get(b) or ob.vertex_groups.new(name=b)).add([i], k, "REPLACE")
    if sub:
        ob.modifiers.new("Sub", "SUBSURF").levels = sub
        ob.modifiers["Sub"].render_levels = sub
    if solid:
        md = ob.modifiers.new("Thick", "SOLIDIFY")
        md.thickness, md.offset = solid, 0
    if ink:
        md = ob.modifiers.new("Ink", "SOLIDIFY")
        md.thickness, md.offset = ink, 1
        md.use_flip_normals, md.use_rim, md.material_offset = True, False, 1
    return ob


def sgnpow(v, p):
    return math.copysign(abs(v) ** p, v)


def loft(name, rings, mat, bone, seg=32, n=2.0, caps=True, **kw):
    """rings: (centre, rx, ry[, axis_u, axis_v]); superellipse exponent n."""
    vs, fs, uv = [], [], []
    for r, ring in enumerate(rings):
        c, rx, ry = Vector(ring[0]), ring[1], ring[2]
        au, av = (ring[3], ring[4]) if len(ring) > 3 else (Vector((1, 0, 0)), Vector((0, 1, 0)))
        for i in range(seg):
            t = 2 * math.pi * i / seg
            vs.append(c + au * rx * sgnpow(math.cos(t), 2 / n) + av * ry * sgnpow(math.sin(t), 2 / n))
            uv.append((i / seg, r / (len(rings) - 1)))
    for r in range(len(rings) - 1):
        for i in range(seg):
            a, b = r * seg + i, r * seg + (i + 1) % seg
            fs.append((a, b, b + seg, a + seg))
    if caps:
        fs += [tuple(range(seg))[::-1], tuple(range((len(rings) - 1) * seg, len(rings) * seg))]
    return finish(name, vs, fs, mat, bone, uv, **kw)


def ellipsoid(name, c, r, mat, bone, rot=(0, 0, 0), seg=32, rings=18, **kw):
    from mathutils import Euler
    q = Euler(rot).to_matrix()
    vs, fs = [Vector((0, 0, 1))], []
    for i in range(1, rings):
        p = math.pi * i / rings
        vs += [Vector((math.sin(p) * math.cos(2 * math.pi * j / seg), math.sin(p) * math.sin(2 * math.pi * j / seg), math.cos(p))) for j in range(seg)]
    vs.append(Vector((0, 0, -1)))
    for j in range(seg):
        k = (j + 1) % seg
        fs.append((0, 1 + j, 1 + k))
        for i in range(rings - 2):
            a = 1 + i * seg
            fs.append((a + j, a + seg + j, a + seg + k, a + k))
        a = 1 + (rings - 2) * seg
        fs.append((a + j, len(vs) - 1, a + k))
    vs = [Vector(c) + q @ Vector((v.x * r[0], v.y * r[1], v.z * r[2])) for v in vs]
    return finish(name, vs, fs, mat, bone, **kw)


def tube(name, pts, radii, mat, bone, seg=12, flat=1.0, normal=None, **kw):
    """Tube through pts; flat<1 flattens along `normal`."""
    pts = [Vector(p) for p in pts]
    rings = []
    for i, p in enumerate(pts):
        d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        ref = Vector(normal) if normal is not None else (Vector((0, 1, 0)) if abs(d.y) < .9 else Vector((1, 0, 0)))
        au = d.cross(ref).normalized()
        av = au.cross(d).normalized()
        rings.append((p, radii[i], radii[i] * flat, au, av))
    return loft(name, rings, mat, bone, seg=seg, **kw)


def on_head(x, z, off=0.0):
    """Front surface point of the head at x, z."""
    k = 1 - ((x - HEAD_C.x) / HEAD_R.x) ** 2 - ((z - HEAD_C.z) / HEAD_R.z) ** 2
    return Vector((x, -HEAD_R.y * math.sqrt(max(k, 0)) - off, z))


# ---------- head ----------
ellipsoid("Head", HEAD_C, HEAD_R, SKIN, "head", seg=56, rings=36)
for s in (-1, 1):
    ellipsoid(f"Ear{s}", (s * .203, .012, Z(412)), (.026, .018, .042), SKIN, "head", rot=(0, s * .12, s * .35))
    ellipsoid(f"EarIn{s}", (s * .209, -.004, Z(412)), (.013, .006, .025), material(f"earin{s}", "#c99b72"), "head", rot=(0, s * .12, s * .35), ink=0)
n0 = on_head(0, Z(458))
ellipsoid("Nose", n0 + Vector((0, -.004, 0)), (.013, .017, .018), SKIN, "head", ink=.002)


def mouth_pts(curve):
    return [on_head(x, Z(489) + curve * (x / .024) ** 2 + (.002 if x < 0 else 0), .0015) for x in [-.024 + .048 * i / 10 for i in range(11)]]


rad = [.0008 + .0019 * math.sin(math.pi * i / 10) for i in range(11)]
mouth = tube("Mouth", mouth_pts(-.004), rad, material("mouth", "#4a2a1a"), "head", seg=8, ink=0)
mouth.shape_key_add(name="Basis")
base = mouth_pts(-.004)
for key, c in (("smile", .009), ("sad", -.011)):
    k = mouth.shape_key_add(name=key)
    for i, p in enumerate(mouth_pts(c)):
        for j in range(8):
            k.data[i * 8 + j].co += p - base[i]
    k.value = 0

# goggles
for s in (-1, 1):
    g = on_head(s * .078, Z(408), .003)
    yaw = s * .22
    fwd = Vector((math.sin(yaw), -math.cos(yaw), 0))
    side = Vector((math.cos(yaw), math.sin(yaw), 0))
    up = Vector((0, 0, 1))
    prof = [(.056, .000), (.071, -.018), (.073, .000), (.069, .013), (.060, .015), (.054, .006)]
    loft(f"Rim{s}", [(g + fwd * d, r, r, side, up) for r, d in prof], GOG, "head", seg=40, caps=False)
    lens = [(g + fwd * (.004 + .012 * math.sqrt(1 - (r / .058) ** 2)), r, r, side, up) for r in (.0579, .053, .044, .032, .018, .004)]
    loft(f"Lens{s}", lens, LENS, "head", seg=40, ink=0)
    loft(f"Pupil{s}", [(g + fwd * .0165, .016, .021, side, up), (g + fwd * .0172, .014, .019, side, up)], PUPIL, "head", seg=24, ink=0)
    arc = []
    for i in range(12):
        a = math.radians(38 + 58 * i / 11)
        arc.append((s * math.sin(a) * (HEAD_R.x + .003), -math.cos(a) * (HEAD_R.y + .003), Z(404)))
    tube(f"Strap{s}", arc, [.0045] * 12, GOG, "head", seg=12, flat=2.1, normal=(0, 0, 1), ink=.0022)
tube("Bridge", [on_head(x, Z(406), .013) for x in (-.022, -.01, .01, .022)], [.007] * 4, GOG, "head", seg=12)


# ---------- hair ----------
def cap_limit(az):
    """Lowest hair z by azimuth (0 = front, pi = back)."""
    f = [(0, Z(330)), (.75, Z(338)), (1.15, Z(362)), (1.45, Z(385)), (1.8, Z(430)), (2.3, Z(480)), (math.pi, Z(492))]
    for (a0, z0), (a1, z1) in zip(f, f[1:]):
        if az <= a1:
            return z0 + (z1 - z0) * (az - a0) / (a1 - a0)
    return f[-1][1]


CAP = HEAD_R * 1.055
vs, fs, NA, NT = [], [], 64, 22
for j in range(NT + 1):
    for i in range(NA):
        az = 2 * math.pi * i / NA
        lo = cap_limit(az if az <= math.pi else 2 * math.pi - az)
        tmax = math.acos(max(-1, min(1, (lo - HEAD_C.z) / CAP.z)))
        t = max(.001, tmax * j / NT)
        vs.append(HEAD_C + Vector((CAP.x * math.sin(t) * math.sin(az), -CAP.y * math.sin(t) * math.cos(az), CAP.z * math.cos(t))))
for j in range(NT):
    for i in range(NA):
        k = (i + 1) % NA
        fs.append((j * NA + i, j * NA + k, (j + 1) * NA + k, (j + 1) * NA + i))
finish("HairCap", vs, fs, HAIR[0], "head", solid=.012)

nclump = 0


def clump(az, el, length, width, lift, sweep, tone, droop=0.0):
    """Leaf-shaped lock rooted on the skull at azimuth/elevation.
    lift: how far it stands off the skull; sweep: sideways bend; droop: extra downward pull."""
    global nclump
    nrm = Vector((math.cos(el) * math.sin(az), -math.cos(el) * math.cos(az), math.sin(el)))
    root = HEAD_C + Vector((CAP.x * nrm.x, CAP.y * nrm.y, CAP.z * nrm.z)) - nrm * .010
    down = Vector((0, 0, -1)) - nrm * nrm.dot(Vector((0, 0, -1)))
    if down.length < .05:
        down = Vector((math.sin(az), -math.cos(az), 0))
    down.normalize()
    sidev = nrm.cross(down)
    d = (nrm * lift + down * (1 - lift) + sidev * sweep).normalized()
    pts, rad_ = [], []
    for i in range(9):
        t = i / 8
        p = root + d * length * t + Vector((0, 0, -1)) * droop * length * t * t + nrm * .018 * math.sin(math.pi * min(t * 1.2, 1))
        if lift < .35:                       # keep hugging locks outside the skull
            q = p - HEAD_C
            k = math.sqrt((q.x / CAP.x) ** 2 + (q.y / CAP.y) ** 2 + (q.z / CAP.z) ** 2)
            if k < 1.03:
                p = HEAD_C + q * (1.03 / k)
        pts.append(p)
        rad_.append(width * (1 if t < .3 else (1 - (t - .3) / .7) ** .85) + .0010)
    nclump += 1
    tube(f"Hair{nclump:03d}", pts, rad_, HAIR[tone], "head", seg=10, flat=.34, normal=nrm, ink=.0028)


# fringe over the forehead
for az, ln, tone, sw in [(-.50, .115, 1, .10), (-.36, .110, 0, .06), (-.21, .135, 1, .12), (-.06, .115, 0, -.04),
                         (.09, .150, 1, .08), (.25, .135, 0, -.10), (.42, .110, 1, -.16)]:
    clump(az, .80, ln * 1.14, .024, .12, sw, tone)
# layered mop over the whole crown, sweeping out from the parting
for el, cnt, ln, wd, lift in [(1.38, 7, .15, .034, .22), (1.14, 11, .15, .034, .30), (.92, 14, .13, .032, .34)]:
    for i in range(cnt):
        az = 2 * math.pi * (i + .5 + random.uniform(-.2, .2)) / cnt
        if el < 1 and (az < .6 or az > 2 * math.pi - .6):
            continue                          # leave the fringe readable
        clump(az, el, ln * random.uniform(.9, 1.15), wd, lift, random.uniform(-.3, .3), random.choice((0, 1, 1, 0, 2)))
# crown spikes (the silhouette of the sheet)
for az, el, ln, tone, lift in [(-.75, 1.12, .125, 1, .70), (.60, 1.16, .125, 1, .72), (1.15, .98, .13, 1, .62), (-1.3, .95, .115, 0, .62),
                               (2.2, 1.10, .115, 0, .66), (-2.3, 1.08, .12, 1, .66)]:
    clump(az, el, ln * random.uniform(1.0, 1.2), .038, lift + .06, random.uniform(-.45, .45), tone)
# side and back shaggy rows
for el, cnt, ln, lift, a0 in [(.70, 9, .115, .46, .85), (.42, 9, .115, .42, 1.18), (.12, 8, .11, .38, 1.80), (-.18, 7, .105, .32, 1.95)]:
    for s in (-1, 1):
        for i in range(cnt):
            az = a0 + (math.pi - a0) * (i + .3 + random.uniform(-.2, .2)) / cnt
            back = az > 2.35
            clump(s * az, el + random.uniform(-.06, .06), ln * random.uniform(.9, 1.2) * (1.25 if back else 1), .034 * random.uniform(.9, 1.15),
                  lift * (.35 if back else 1), s * random.uniform(-.35, .25), random.choice((0, 0, 1, 1, 2)))
# nape
for i in range(9):
    clump(math.pi + (i - 4) * .19, -.50, .085, .025, .10, random.uniform(-.15, .15), (0, 1, 0, 2, 1)[i % 5])

# ---------- body ----------
def smooth(a, b, x):
    t = max(0, min(1, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


def torso_w(v):
    k = smooth(.52, .62, v.z)
    return {"chest": k, "hips": 1 - k}


def coat_w(v):
    k = smooth(.52, .62, v.z)
    leg = .55 * (1 - smooth(.32, .47, v.z))
    side = smooth(-.05, .05, v.x)
    return {"chest": k, "hips": (1 - k) * (1 - leg), "thigh.L": leg * side, "thigh.R": leg * (1 - side)}


tube("Neck", [(0, .005, .73), (0, .003, .775), (0, 0, .815)], [.050, .046, .044], NECK, torso_w, seg=28)
loft("Sweater", [((0, 0, z), rx, ry) for z, rx, ry in [(.455, .078, .056), (.50, .078, .057), (.60, .086, .060), (.69, .096, .061), (.745, .085, .055), (.775, .052, .046)]],
     SWEATER, torso_w, seg=64, n=2.4)
loft("Belt", [((0, 0, z), .083, .061) for z in (.450, .467, .484)], BELT, "hips", seg=48, n=2.4)
for nm, sx, sz, y, mt in (("Buckle", .024, .016, -.064, BRASS), ("BuckleIn", .016, .009, -.0675, BELT)):
    loft(nm, [((0, y + d, .467), sx * k, sz * k, Vector((1, 0, 0)), Vector((0, 0, 1))) for d, k in ((.003, 1), (0, 1), (-.003, .92))], mt, "hips", seg=24, n=7, ink=.002 if nm == "Buckle" else 0)

# coat: open-front shell
ROWS = [(.788, .070, .060), (.772, .118, .068), (.745, .140, .074), (.70, .143, .078), (.60, .147, .083), (.48, .160, .092), (.38, .173, .102), (Z(815), .183, .110)]


def coat_dims(z):
    for (z0, a0, b0), (z1, a1, b1) in zip(ROWS, ROWS[1:]):
        if z >= z1:
            t = max(0, min(1, (z0 - z) / (z0 - z1)))
            return a0 + (a1 - a0) * t, b0 + (b1 - b0) * t
    return ROWS[-1][1:]


CN = 2.5


def coat_y(x, z):
    rx, ry = coat_dims(z)
    return -ry * (1 - min(.98, abs(x) / rx) ** CN) ** (1 / CN)


vs, fs, uv = [], [], []
SEG, NZ = 72, 30
for r in range(NZ + 1):
    z = ROWS[0][0] + (ROWS[-1][0] - ROWS[0][0]) * r / NZ
    rx, ry = coat_dims(z)
    gap = .046 + (.064 - .046) * (1 - smooth(.70, .788, z))
    t0 = math.acos(min(.95, (gap / rx)) ** (CN / 2))
    for i in range(SEG + 1):                 # from right front edge round the back to left front edge
        t = -t0 + (math.pi + 2 * t0) * i / SEG
        fold = .003 * math.sin(i * .9) * smooth(.55, .32, z)
        vs.append(Vector(((rx + fold) * sgnpow(math.cos(t), 2 / CN), (ry + fold) * sgnpow(math.sin(t), 2 / CN), z)))
        uv.append((i / SEG, r / NZ))
for r in range(NZ):
    for i in range(SEG):
        a = r * (SEG + 1) + i
        fs.append((a, a + 1, a + SEG + 2, a + SEG + 1))
finish("Coat", vs, fs, COAT, coat_w, uv, solid=.007)
# back seam and vent
tube("BackSeam", [(0, coat_dims(z)[1] + .004, z) for z in (.74, .66, .58, .50, .42)], [.0012] * 5, INK, coat_w, seg=6, ink=0)
tube("Vent", [(0, coat_dims(z)[1] + .0085, z) for z in (.41, .38, .34, .306)], [.0015, .004, .008, .011], BELT, coat_w, seg=8, flat=.2, normal=(0, 1, 0), ink=0)


def patch(name, poly, mat, off, bone=coat_w, solid=.005):
    """Flat 2-D shape (x, z) draped on the coat front."""
    bm = bmesh.new()
    bm.faces.new([bm.verts.new((x, 0, z)) for x, z in poly])
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges, cuts=4, use_grid_fill=True)
    for v in bm.verts:
        v.co.y = coat_y(v.co.x, v.co.z) - off
    bm.verts.index_update()
    v_ = [v.co.copy() for v in bm.verts]
    f_ = [tuple(v.index for v in f.verts) for f in bm.faces]
    bm.free()
    return finish(name, v_, f_, mat, bone, solid=solid, ink=.0026)


for s in (-1, 1):
    px = [(262, 531), (244, 532), (238, 556), (254, 572), (232, 587), (259, 659), (262, 600)]
    patch(f"Lapel{s}", [(-s * X(x), Z(y)) for x, y in px], COATL, .012)
    b = (s * .093, coat_y(.093, Z(719)) - .005, Z(719))
    ellipsoid(f"Button{s}", b, (.0085, .004, .0085), BELT, coat_w, ink=.0015, seg=20, rings=10)
# collar round the back of the neck
vs, fs = [], []
prof = [(.054, .052, .780), (.056, .056, .806), (.066, .066, .806), (.088, .078, .770)]
for r, (rx, ry, z) in enumerate(prof):
    for i in range(33):
        t = -.62 + (math.pi + 1.24) * i / 32
        vs.append((rx * math.cos(t), ry * math.sin(t) + .004, z))
for r in range(3):
    for i in range(32):
        a = r * 33 + i
        fs.append((a, a + 1, a + 34, a + 33))
finish("Collar", vs, fs, COATL, "chest", solid=.005)

# ribbon tie
ty = -.066
for s in (-1, 1):
    ellipsoid(f"Bow{s}", (s * .023, ty - .004, Z(536)), (.023, .008, .010), TIE, "chest", rot=(0, s * .12, 0), ink=.0015, seg=20, rings=12)
    tube(f"Ribbon{s}", [(0, ty - .004, Z(538)), (s * .008, ty - .003, Z(560)), (s * .017, ty - .001, Z(596))], [.005, .007, .008], TIE, "chest", seg=8, flat=.25, normal=(0, 1, 0), ink=.0012)
ellipsoid("Knot", (0, ty - .008, Z(536)), (.009, .008, .009), TIE, "chest", ink=.0012, seg=16, rings=10)

# ---------- arms ----------
SH, EL, WR = Vector((.128, .004, .742)), Vector((.166, .008, .590)), Vector((.180, -.004, .428))


def mirror(v, s):
    return Vector((v.x * s, v.y, v.z))


for s, sd in ((1, "L"), (-1, "R")):
    a, b, c = mirror(SH, s), mirror(EL, s), mirror(WR, s)
    ax = (c - a).normalized()

    def arm_w(v, a=a, b=b, c=c, sd=sd):
        d = (a - v).z
        e, w = (a - b).z, (a - c).z
        el = smooth(e - .035, e + .035, d)
        sh = .5 * (1 - smooth(-.02, .035, d))
        return {"chest": sh, f"upper_arm.{sd}": (1 - el) * (1 - sh), f"forearm.{sd}": el}

    pts, rs = [], []
    for i in range(17):
        t = .92 * i / 16               # stop inside the cuff so the sleeve end never pokes out
        p = a.lerp(b, t * 2) if t < .5 else b.lerp(c, t * 2 - 1)
        pts.append(p + Vector((0, 0, .018)) * (1 - min(1, t * 6)))
        rs.append([.022, .034, .040, .041][i] if i < 4 else .041 - .004 * math.sin((t - .2) * 4))
    tube(f"Sleeve{sd}", pts, rs, COAT, arm_w, seg=24)
    cu = [c + (b - c).normalized() * k for k in (.088, .086, .040, -.004, -.0052)]
    tube(f"Cuff{sd}", cu, [.038, .044, .046, .048, .036], COATL, f"forearm.{sd}", seg=28)
    # hand
    hd = c + Vector((0, 0, -.030))
    hb = f"hand.{sd}"
    tube(f"Wrist{sd}", [c + Vector((0, 0, .015)), hd], [.018, .019], SKIN, hb, seg=16, ink=.002)
    ellipsoid(f"Palm{sd}", hd + Vector((0, 0, -.006)), (.016, .024, .026), SKIN, hb, ink=.0022, seg=24, rings=14)
    for i in range(4):
        fy = -.017 + i * .0115
        ln = (.030, .036, .035, .028)[i]
        q = hd + Vector((0, fy, -.022))
        tube(f"Finger{sd}{i}", [q, q + Vector((-s * .001, 0, -ln * .5)), q + Vector((-s * .005, 0, -ln)), q + Vector((-s * .006, 0, -ln - .004))],
             [.0065, .0066, .0058, .0025], SKIN, hb if i == 0 else f"fingers.{sd}", seg=12, ink=.0017)
    q = hd + Vector((-s * .006, -.020, .002))
    tube(f"Thumb{sd}", [q, q + Vector((-s * .006, -.011, -.012)), q + Vector((-s * .008, -.013, -.027)), q + Vector((-s * .008, -.013, -.031))],
         [.0075, .0075, .0062, .0025], SKIN, hb, seg=12, ink=.0017)

# ---------- legs ----------
loft("Hips", [((0, 0, z), rx, ry) for z, rx, ry in [(.470, .076, .053), (.44, .075, .053), (.415, .070, .051), (.40, .060, .045)]], TROU, "hips", seg=48, n=2.4)
for s, sd in ((1, "L"), (-1, "R")):
    lx = s * .036

    def leg_w(v, sd=sd):
        k = 1 - smooth(.205, .265, v.z)
        h = .5 * smooth(.40, .45, v.z)
        return {"hips": h, f"thigh.{sd}": (1 - k) * (1 - h), f"shin.{sd}": k}

    zs = [.445, .42, .38, .33, .29, .26, .24, .22, .19, .14, .09, .045, .030]
    loft(f"Leg{sd}", [((lx, 0, z), .0335 - .0015 * (i > 2), .040 - .005 * min(1, i / 5)) for i, z in enumerate(zs)], TROU, leg_w, seg=32)
    U, V = Vector((1, 0, 0)), Vector((0, 0, 1))
    sh = [(.036, .020, .015, .022), (.032, .029, .022, .024), (.010, .031, .023, .025), (-.020, .032, .021, .023), (-.050, .034, .017, .019), (-.074, .031, .014, .016), (-.088, .021, .010, .012), (-.092, .008, .004, .011)]
    loft(f"Shoe{sd}", [((lx + s * .003, y, cz), w, h, U, V) for y, w, h, cz in sh], SHOE, f"foot.{sd}", seg=28, n=2.6)
    loft(f"Sole{sd}", [((lx + s * .003, -.028, z), .036, .067) for z in (.0005, .007)], BELT, f"foot.{sd}", seg=36, n=2.6, ink=0)

# ---------- rig ----------
arm = bpy.data.armatures.new("HelionRig")
rig = bpy.data.objects.new("HELION_RIG", arm)
col.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode="EDIT")


def bone(n, h, t, parent=None, deform=True):
    b = arm.edit_bones.new(n)
    b.head, b.tail, b.use_deform = h, t, deform
    if parent:
        b.parent = arm.edit_bones[parent]
    return b


bone("root", (0, 0, 0), (0, .12, 0), deform=False)
bone("hips", (0, 0, .44), (0, 0, .57), "root")
bone("chest", (0, 0, .57), (0, 0, .76), "hips")
bone("head", (0, 0, .79), (0, 0, 1.2), "chest")
for s, sd in ((1, "L"), (-1, "R")):
    a, b, c = mirror(SH, s), mirror(EL, s), mirror(WR, s)
    bone(f"upper_arm.{sd}", a, b, "chest")
    bone(f"forearm.{sd}", b, c, f"upper_arm.{sd}")
    bone(f"hand.{sd}", c, c + Vector((0, 0, -.08)), f"forearm.{sd}")
    k = c + Vector((0, 0, -.052))
    bone(f"fingers.{sd}", k, k + Vector((0, 0, -.035)), f"hand.{sd}")
    x = s * .036
    bone(f"thigh.{sd}", (x, 0, .43), (x, -.004, .235), "hips")
    bone(f"shin.{sd}", (x, -.004, .235), (x, 0, .045), f"thigh.{sd}")
    bone(f"foot.{sd}", (x, 0, .045), (x, -.08, .012), f"shin.{sd}")
    bone(f"IK_hand.{sd}", c, c + Vector((0, .05, 0)), "root", False)
    bone(f"IK_foot.{sd}", (x, 0, .045), (x, -.08, .012), "root", False)
    bone(f"pole_elbow.{sd}", (s * .30, .30, .55), (s * .30, .34, .55), "root", False)
    bone(f"pole_knee.{sd}", (x, -.4, .235), (x, -.44, .235), "root", False)
bpy.ops.object.mode_set(mode="OBJECT")
for sd in "LR":
    for bn, t, p in ((f"forearm.{sd}", f"IK_hand.{sd}", f"pole_elbow.{sd}"), (f"shin.{sd}", f"IK_foot.{sd}", f"pole_knee.{sd}")):
        c = rig.pose.bones[bn].constraints.new("IK")
        c.target, c.subtarget, c.chain_count = rig, t, 2
        c.pole_target, c.pole_subtarget = rig, p
        # choose the pole angle that leaves the rest pose undisturbed
        rest = arm.bones[bn].head_local
        err = []
        for a in range(-180, 180, 5):
            c.pole_angle = math.radians(a)
            bpy.context.view_layer.update()
            err.append(((rig.pose.bones[bn].head - rest).length, a))
        c.pole_angle = math.radians(min(err)[1])
        print("POLE", bn, min(err))
for ob in list(col.objects):
    if ob.type == "MESH":
        ob.parent = rig
        md = ob.modifiers.new("Rig", "ARMATURE")
        md.object = rig
        ob.modifiers.move(len(ob.modifiers) - 1, 0)
for sd in "LR":
    c = rig.pose.bones[f"foot.{sd}"].constraints.new("COPY_ROTATION")   # foot stays flat unless its control turns
    c.target, c.subtarget = rig, f"IK_foot.{sd}"
rig.show_in_front = True

pts = [ob.matrix_world @ v.co for ob in col.objects if ob.type == "MESH" for v in ob.data.vertices]
print("HEIGHT", round(max(p.z for p in pts), 3), "minz", round(min(p.z for p in pts), 4), "objects", len(col.objects))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, "helion_3d.blend"), compress=True)
