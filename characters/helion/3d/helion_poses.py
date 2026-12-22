"""Poses and cycles for HELION_RIG. Import and call, or run to store them as actions in helion_3d.blend."""
import math
import os

import bpy
from mathutils import Vector

FPS = 24
REST_HAND = {"L": Vector((.180, -.004, .428)), "R": Vector((-.180, -.004, .428))}
REST_FOOT = {"L": Vector((.036, 0, .045)), "R": Vector((-.036, 0, .045))}


def put(rig, bone, pos):
    """Move a control bone to an armature-space position."""
    pb = rig.pose.bones[bone]
    pb.location = pb.bone.matrix_local.inverted() @ Vector(pos)


def turn(rig, bone, x=0, y=0, z=0):
    """Rotate in armature axes: x = nod, y = lean sideways, z = look left/right (degrees)."""
    from mathutils import Euler
    pb = rig.pose.bones[bone]
    m = pb.bone.matrix_local.to_3x3()
    q = Euler([math.radians(a) for a in (x, y, z)]).to_matrix()
    pb.rotation_mode = "QUATERNION"
    pb.rotation_quaternion = (m.inverted() @ q @ m).to_quaternion()


def reset(rig):
    for pb in rig.pose.bones:
        pb.location, pb.rotation_mode, pb.rotation_quaternion = (0, 0, 0), "QUATERNION", (1, 0, 0, 0)


def drop(rig, dz, x=0):
    pb = rig.pose.bones["hips"]
    pb.location = pb.bone.matrix_local.to_3x3().inverted() @ Vector((x, 0, dz))


def idle(rig, p=0):
    reset(rig)
    b = math.sin(2 * math.pi * p)
    drop(rig, -.0006 + .0005 * b)          # legs are nearly straight: a few mm bends the knees a lot
    turn(rig, "chest", x=1 * b)
    turn(rig, "head", x=-1 * b, z=5 * math.sin(2 * math.pi * p + .6))
    for s, sd in ((1, "L"), (-1, "R")):
        put(rig, f"IK_hand.{sd}", REST_HAND[sd] + Vector((s * .004, -.016, .010 + .003 * b)))


def thinking(rig, p=0):
    idle(rig, p)
    put(rig, "IK_hand.R", (-.052, -.205, .752 + .002 * math.sin(2 * math.pi * p)))
    put(rig, "pole_elbow.R", (-.30, -.05, .30))
    turn(rig, "fingers.R", y=-70)
    put(rig, "IK_hand.L", (.050, -.165, .560))
    put(rig, "pole_elbow.L", (.45, .10, .45))
    turn(rig, "head", x=5, y=5, z=-8)


def point(rig, p=0):
    idle(rig, p)
    put(rig, "IK_hand.L", (.405, -.110, .790))
    put(rig, "pole_elbow.L", (.35, .20, .35))
    turn(rig, "fingers.L", y=100)
    turn(rig, "head", z=14)
    turn(rig, "chest", z=8)


def walk(rig, p=0):
    reset(rig)
    drop(rig, -.013 - .009 * math.cos(4 * math.pi * p), x=.006 * math.sin(2 * math.pi * p))
    turn(rig, "hips", z=6 * math.cos(2 * math.pi * p))
    turn(rig, "chest", x=4, z=-12 * math.cos(2 * math.pi * p))
    turn(rig, "head", x=-3, z=6 * math.cos(2 * math.pi * p), y=2 * math.sin(2 * math.pi * p))
    for s, sd, q in ((1, "L", p % 1), (-1, "R", (p + .5) % 1)):
        if q < .5:                                     # planted, slides back at constant speed
            k = q / .5
            y, z, a = -.085 + .17 * k, 0, 14 * max(0, 1 - k * 6) * -1 + 22 * max(0, k * 4 - 3)
        else:                                          # swing forward
            k = (q - .5) / .5
            e = k * k * (3 - 2 * k)
            y, z, a = .085 - .17 * e, .045 * math.sin(math.pi * k), 22 * (1 - k) ** 2 - 14 * k ** 3
        put(rig, f"IK_foot.{sd}", REST_FOOT[sd] + Vector((0, y, z + .02 * max(0, a) / 22)))
        turn(rig, f"IK_foot.{sd}", x=a)
        sw = math.cos(2 * math.pi * q)                 # arm opposes its own leg
        put(rig, f"IK_hand.{sd}", REST_HAND[sd] + Vector((0, .085 * sw - .02, .022 + .02 * abs(sw))))


POSES = {"idle": (idle, 72), "thinking": (thinking, 72), "point": (point, 72), "walk": (walk, 24)}


def key(rig, frame):
    for pb in rig.pose.bones:
        pb.keyframe_insert("location", frame=frame)
        pb.keyframe_insert("rotation_quaternion", frame=frame)


def bake(rig):
    rig.animation_data_create()
    for name, (fn, length) in POSES.items():
        act = bpy.data.actions.new(f"HELION_{name}")
        act.use_fake_user = True
        rig.animation_data.action = act
        for f in range(0, length + 1, 2):
            fn(rig, f / length)
            key(rig, f + 1)
    rig.animation_data.action = bpy.data.actions["HELION_idle"]


if __name__ == "__main__":
    bake(bpy.data.objects["HELION_RIG"])
    bpy.context.scene.render.fps = FPS
    bpy.context.scene.frame_end = 72
    bpy.ops.wm.save_mainfile()
    print("ACTIONS", [a.name for a in bpy.data.actions])
