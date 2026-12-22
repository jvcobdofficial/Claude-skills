"""Headless cloud render for .blend files made on the PC.

Usage:
  blender -b blender/projects/<name>/scene.blend -P blender/render.py -- \
      [--out DIR] [--engine CYCLES|EEVEE] [--samples N] [--frames a-b|still] [--res PCT]
"""
import argparse
import os
import sys

import bpy

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument("--out", default=None)
ap.add_argument("--engine", default="CYCLES")
ap.add_argument("--samples", type=int, default=64)
ap.add_argument("--frames", default="still")
ap.add_argument("--res", type=int, default=100)
a = ap.parse_args(argv)

sc = bpy.context.scene
blend_dir = os.path.dirname(bpy.data.filepath)
out = a.out or os.path.join(blend_dir, "renders")
os.makedirs(out, exist_ok=True)

bpy.ops.file.find_missing_files(directory=blend_dir)  # relink textures next to the .blend
sc.render.resolution_percentage = a.res
if a.engine.upper().startswith("EEVEE"):
    try:
        sc.render.engine = "BLENDER_EEVEE"  # Blender 5.x
    except TypeError:
        sc.render.engine = "BLENDER_EEVEE_NEXT"  # Blender 4.2-4.4
else:
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.samples = a.samples
    sc.cycles.use_denoising = True

if a.frames == "still":
    sc.render.image_settings.file_format = "PNG"
    sc.render.filepath = os.path.join(out, "still.png")
    bpy.ops.render.render(write_still=True)
else:
    s, e = (int(x) for x in a.frames.split("-"))
    sc.frame_start, sc.frame_end = s, e
    sc.render.image_settings.file_format = "PNG"
    sc.render.filepath = os.path.join(out, "frame_")
    bpy.ops.render.render(animation=True)
print("RENDER_DONE", out)
