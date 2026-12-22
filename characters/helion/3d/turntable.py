"""Walk cycle on a full turn. blender -b helion_3d.blend -P turntable.py -- frames_dir start end (48 frames, 12 fps)"""
import math
import os
import sys

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import helion_poses as hp

d, a, b = sys.argv[sys.argv.index("--") + 1:]
sc = bpy.context.scene
rig = bpy.data.objects["HELION_RIG"]
rig.animation_data_clear()
src = open(os.path.join(HERE, "turnaround.py")).read()
exec(src[src.index("def light"):src.index("sc.render.resolution_x")])
cam.type, cam.lens = "PERSP", 60
co.location, co.rotation_euler = (0, -4.6, .85), (math.radians(87.6), 0, 0)
sc.cycles.samples = 10
sc.render.use_persistent_data = True
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 720, 1280, 100
for f in range(int(a), int(b)):
    hp.walk(rig, (f / 12) % 1)
    rig.rotation_euler.z = 2 * math.pi * f / 48
    sc.render.filepath = os.path.join(d, f"{f:03d}.png")
    bpy.ops.render.render(write_still=True)
