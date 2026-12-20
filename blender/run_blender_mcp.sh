#!/bin/sh
# Run Blender (with MCP for Blender addon) on a virtual display in the cloud, server on port 9876.
xvfb-run -a -s "-screen 0 1280x720x24" blender --python /home/user/claude-skills/blender/start_server.py > /home/user/blender_mcp.log 2>&1 &
