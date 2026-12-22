"""Shot 01 (5 s): Helion thinks by the fire, the camera pushes in, an idea lands.
Keys everything into a playable file:
  blender -b scene_3d_helion.blend -P shot01_idea.py -- shot01_idea.blend
"""
import math
import os
import sys

import bpy
from mathutils import Matrix, Quaternion, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "../../../characters/helion/3d"))
import helion_poses as hp

FPS, LENGTH = 24, 120
IDEA = 3.0                                   # second at which the idea lands
out = sys.argv[sys.argv.index("--") + 1]
sc = bpy.context.scene
rig = bpy.data.objects["HELION_RIG"]


def ease(a, b, t):
    k = max(0, min(1, (t - a) / (b - a)))
    return k * k * (3 - 2 * k)


def pop(a, b, t):
    """0 -> 1 with a small overshoot."""
    k = max(0, min(1, (t - a) / (b - a)))
    return 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2


def mix(a, b, k):
    return Vector(a).lerp(Vector(b), k)


# ---------- Helion ----------
CHIN, RAISED = (-.052, -.205, .752), (-.232, -.175, .815)
ELBOW_CHIN, ELBOW_RAISED = (-.30, -.05, .30), (-.42, .02, .30)


# hand held up: fingers up, palm to camera, thumb toward the head
HAND_UP = Matrix(((0, -1, 0), (-1, 0, 0), (0, 0, -1)))


def raise_hand(k):
    """Blend hand.R from following the forearm (k=0) to HAND_UP (k=1)."""
    pb, fore = rig.pose.bones["hand.R"], rig.pose.bones["forearm.R"]
    pb.rotation_quaternion = (1, 0, 0, 0)
    bpy.context.view_layer.update()
    rest = pb.bone.matrix_local.to_3x3()
    follow = fore.matrix.to_3x3() @ fore.bone.matrix_local.to_3x3().inverted()
    delta = rest.inverted() @ follow.inverted() @ HAND_UP @ rest
    pb.rotation_quaternion = Quaternion().slerp(delta.to_quaternion(), max(0, min(1, k)))


def act(t):
    hp.idle(rig, t / 3)
    up = pop(IDEA, IDEA + .42, t)
    dip = math.sin(math.pi * ease(IDEA - .28, IDEA + .10, t))          # anticipation before the pop
    tap = .006 * max(0, math.sin(2 * math.pi * t * 1.4)) * (1 - ease(IDEA - .5, IDEA - .3, t))
    hp.put(rig, "IK_hand.R", mix(CHIN, RAISED, up) + Vector((0, 0, -tap - .014 * dip)))
    hp.put(rig, "pole_elbow.R", mix(ELBOW_CHIN, ELBOW_RAISED, min(1, up)))
    hp.turn(rig, "fingers.R", y=-70 - 50 * min(1, up))
    hp.put(rig, "IK_hand.L", mix((.050, -.165, .560), (.150, -.075, .475), ease(IDEA, IDEA + .55, t)))
    hp.put(rig, "pole_elbow.L", (.45, .10, .45))
    slow = math.sin(2 * math.pi * t / 4.2)
    hp.turn(rig, "head", x=7 + 4 * dip - 10 * up, y=5 - 6 * up, z=-10 + 3 * slow * (1 - min(1, up)) + 14 * up)
    hp.turn(rig, "chest", x=2 + 2 * dip - 3 * up, z=-2 + 4 * up)
    raise_hand(up)


def key_smile(t, frame):
    sk = bpy.data.objects["H_Mouth"].data.shape_keys.key_blocks["smile"]
    sk.value = ease(IDEA + .05, IDEA + .40, t)
    sk.keyframe_insert("value", frame=frame)


# ---------- camera ----------
cam = bpy.data.objects["Cam"]
cam.data.lens = 32
focus = bpy.data.objects.new("CamFocus", None)
focus.location = rig.location + Vector((0, -.17, 1.02))
sc.collection.objects.link(focus)
cam.data.dof.use_dof = True
cam.data.dof.focus_object = focus
cam.data.dof.aperture_fstop = 1.6
cam.rotation_mode = "QUATERNION"


def key_camera(t, frame):
    k = ease(-.6, 5.4, t)
    pos = mix((.40, 1.20, 1.16), (.10, 2.12, 1.10), k)
    aim = mix((-.22, 3.5, .93), (-.36, 3.5, 1.02), k)
    drift = Vector((.006 * math.sin(t * 1.3), 0, .005 * math.sin(t * 1.7 + 1)))
    cam.location = pos + drift
    cam.rotation_quaternion = (aim - cam.location).to_track_quat("-Z", "Y")
    cam.keyframe_insert("location", frame=frame)
    cam.keyframe_insert("rotation_quaternion", frame=frame)


# ---------- fire ----------
def flicker(t, seed):
    return (.5 * math.sin(t * 9.1 + seed * 2.1) + .3 * math.sin(t * 15.7 + seed * 4.7) + .2 * math.sin(t * 23.3 + seed))


# lower emission keeps the flame colours from washing out to pink
for name, colour, strength in (("fire_outer", (1, .13, .004, 1), 1.0), ("fire_inner", (1, .42, .03, 1), 2.0)):
    p = next(n for n in bpy.data.materials[name].node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    p.inputs["Emission Color"].default_value = colour
    p.inputs["Emission Strength"].default_value = strength

flames = []
for i, ob in enumerate(sorted((o for o in bpy.data.objects if o.name.startswith("Flame")), key=lambda o: o.name)):
    ws = [ob.matrix_world @ v.co for v in ob.data.vertices]
    base = Vector((sum(p.x for p in ws) / len(ws), sum(p.y for p in ws) / len(ws), min(p.z for p in ws)))
    flames.append((ob, ob.matrix_world.copy(), base, i))
lights = [(bpy.data.lights[bpy.data.objects[n].data.name], bpy.data.objects[n].data.energy, amt, s)
          for n, amt, s in (("L_fire", .22, 1), ("L_desk", .08, 5))]


def key_fire(t, frame):
    for ob, m0, base, i in flames:
        f = flicker(t, i)
        sx, sz = 1 - .07 * f, 1 + .17 * f
        ob.matrix_world = Matrix.Translation(base) @ Matrix.Diagonal((sx, 1, sz, 1)) @ Matrix.Translation(-base) @ m0
        for p in ("location", "scale"):
            ob.keyframe_insert(p, frame=frame)
    for d, e, amt, s in lights:
        d.energy = e * (1 + amt * flicker(t, s))
        d.keyframe_insert("energy", frame=frame)


rig.animation_data_create()
rig.animation_data.action = bpy.data.actions.new("SHOT01_idea")
for f in range(LENGTH):
    t = f / FPS
    act(t)
    hp.key(rig, f + 1)
    key_smile(t, f + 1)
    key_camera(t, f + 1)
    key_fire(t, f + 1)

sc.camera = cam
sc.frame_start, sc.frame_end, sc.render.fps = 1, LENGTH, FPS
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 720, 1280, 100
sc.cycles.samples, sc.cycles.use_denoising = 20, True
sc.cycles.max_bounces = 6
sc.render.use_persistent_data = True
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, out), compress=True)
