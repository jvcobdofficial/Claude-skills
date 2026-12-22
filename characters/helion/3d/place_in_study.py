"""Swap the flat card in the study scene for the 3D model.
blender -b ../../../blender/projects/helion_study/scene.blend -P place_in_study.py -- pose out.blend"""
import math
import os
import sys

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
pose, out = sys.argv[sys.argv.index("--") + 1:]
card = bpy.data.objects.get("Helion")
if card:
    bpy.data.objects.remove(card)
with bpy.data.libraries.load(os.path.join(HERE, "helion_3d.blend")) as (src, dst):
    dst.collections = ["HELION"]
    dst.actions = src.actions
bpy.context.scene.collection.children.link(dst.collections[0])
rig = bpy.data.objects["HELION_RIG"]
rig.location, rig.rotation_euler = (-.42, 3.5, 0), (0, 0, math.radians(8))
rig.animation_data_create()
act = bpy.data.actions[f"HELION_{pose}"]
rig.animation_data.action = act
if act.slots:
    rig.animation_data.action_slot = act.slots[0]
sc = bpy.context.scene
sc.render.fps, sc.frame_start, sc.frame_end = 24, 1, 72
sc.cycles.transparent_max_bounces = 24
sc.frame_set(1)
# soft warm key so the figure separates from the bright fireplace
d = bpy.data.lights.new("L_helion", "AREA")
d.energy, d.size, d.color = 48, .8, (1, .85, .65)
o = bpy.data.objects.new("L_helion", d)
o.location = (.9, 1.6, 2.1)
from mathutils import Vector
o.rotation_euler = (Vector((-.42, 3.5, .9)) - o.location).to_track_quat("-Z", "Y").to_euler()
sc.collection.objects.link(o)
bpy.ops.wm.save_as_mainfile(filepath=out, compress=True)
