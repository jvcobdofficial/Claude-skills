"""Orthographic model-sheet render. blender -b helion_3d.blend -P turnaround.py -- out.png [pct]"""
import math
import sys

import bpy

a = sys.argv[sys.argv.index("--") + 1:]
sc = bpy.context.scene
src = bpy.data.collections["HELION"]
rig = bpy.data.objects["HELION_RIG"]
rig.data.pose_position = "REST"
for i, ang in enumerate((0, -40, -90, 180)):
    e = bpy.data.objects.new(f"View{i}", None)
    e.instance_type, e.instance_collection = "COLLECTION", src
    e.location, e.rotation_euler = ((i - 1.5) * .62, 0, 0), (0, 0, math.radians(ang))
    sc.collection.objects.link(e)
bpy.context.view_layer.layer_collection.children["HELION"].exclude = True


def light(loc, e, size, c):
    d = bpy.data.lights.new("l", "AREA")
    d.energy, d.size, d.color = e, size, c
    o = bpy.data.objects.new("l", d)
    o.location = loc
    o.rotation_euler = (-o.location).to_track_quat("-Z", "Y").to_euler()
    sc.collection.objects.link(o)


light((-2, -3, 3), 130, 2, (1, .9, .75))
light((2.5, -3, 1.5), 60, 3, (.8, .88, 1))
light((0, 3, 2.5), 90, 2, (1, .85, .6))
m = bpy.data.materials.new("bg")
m.use_nodes = True
m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (.12, .115, .1, 1)
bpy.ops.mesh.primitive_plane_add(size=12)
bpy.context.object.data.materials.append(m)
w = bpy.data.worlds.new("w")
sc.world = w
w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (.16, .155, .14, 1)
cam = bpy.data.cameras.new("c")
co = bpy.data.objects.new("c", cam)
sc.collection.objects.link(co)
cam.type, cam.ortho_scale = "ORTHO", 2.6
co.location, co.rotation_euler = (0, -5, .68), (math.pi / 2, 0, 0)
sc.camera = co
sc.render.engine = "CYCLES"
sc.cycles.samples, sc.cycles.use_denoising = 24, True
sc.view_settings.view_transform = "Standard"
sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
sc.render.resolution_percentage = int(a[1]) if len(a) > 1 else 100
sc.render.filepath = a[0]
bpy.ops.render.render(write_still=True)
