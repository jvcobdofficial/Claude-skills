# Started by Blender under Xvfb: turn on the MCP for Blender socket server (port 9876).
import bpy

def _start():
    try:
        bpy.context.scene.blendermcp_server_running = False
        bpy.ops.blendermcp.start_server()
        print("MCP_SERVER_STARTED", flush=True)
    except Exception as e:  # report and keep Blender alive
        print("MCP_SERVER_FAIL", e, flush=True)
    return None

bpy.app.timers.register(_start, first_interval=2.0)
