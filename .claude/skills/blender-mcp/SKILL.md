---
name: blender-mcp
description: Control a running Blender from Claude through the Blender MCP server (github.com/ahujasid/blender-mcp) - create and edit objects, materials, lighting and cameras, run Blender Python, pull Poly Haven / Sketchfab / Hyper3D assets, and render. Use when the user wants to build or change a 3D scene in Blender by talking to Claude.
---

# Blender MCP

Needs Blender (3.0 or newer) running on the user's own computer. It does not work in a cloud container that has no Blender.

## Setup (on the user's machine)
1. Install uv (`brew install uv`, or `pip install uv`).
2. Download `addon.py` from the repo. In Blender, go to Edit > Preferences > Add-ons > Install, pick `addon.py` and enable "Interface: Blender MCP".
3. In Blender, open the 3D View sidebar (N), go to the BlenderMCP tab and click "Connect to Claude" (port 9876).
4. Add the server to Claude Code: `claude mcp add blender -- uvx blender-mcp`. Alternatively, add `{"mcpServers":{"blender":{"command":"uvx","args":["blender-mcp"]}}}` to the MCP config.

## Use
- Tools include `get_scene_info`, `get_object_info`, `execute_blender_code`, Poly Haven / Sketchfab / Hyper3D search and download, and viewport screenshot.
- Work in small steps: inspect the scene, change one thing, take a screenshot, check it.
- `execute_blender_code` runs arbitrary Python inside Blender. Save the .blend file first.
- If the tools are missing, the add-on is not connected. Ask the user to click Connect in Blender.
