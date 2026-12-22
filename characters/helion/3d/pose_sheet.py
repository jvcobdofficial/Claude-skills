"""Pose contact sheet. blender -b helion_3d.blend -P pose_sheet.py -- out.png [pct]"""
import math
import os
import sys

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import helion_poses as hp

a = sys.argv[sys.argv.index("--") + 1:]
sc = bpy.context.scene
rig = bpy.data.objects["HELION_RIG"]
rig.animation_data_clear()
dg = bpy.context.evaluated_depsgraph_get
shots = [(hp.idle, 0, -15), (hp.thinking, 0, -20), (hp.point, 0, -10), (hp.walk, 0, -60), (hp.walk, .2, -60), (hp.walk, .5, -60)]
meshes = [o for o in bpy.data.collections["HELION"].objects if o.type == "MESH"]
for i, (fn, p, ang) in enumerate(shots):
    fn(rig, p)
    bpy.context.view_layer.update()
    e = bpy.data.objects.new("e", None)
    e.location, e.rotation_euler = ((i - 2.5) * .55, 0, 0), (0, 0, math.radians(ang))
    sc.collection.objects.link(e)
    g = dg()
    for o in meshes:
        n = bpy.data.objects.new("s", bpy.data.meshes.new_from_object(o.evaluated_get(g)))
        n.parent = e
        sc.collection.objects.link(n)
bpy.data.collections["HELION"].hide_render = True
src = open(os.path.join(HERE, "turnaround.py")).read()
exec(src[src.index("def light"):].replace("2.6\n", "3.4\n"))
