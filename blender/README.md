# Blender: কাজ PC-তে, render cloud-এ

## ১. PC-তে একবার setup (Blender MCP)
1. `github.com/ahujasid/blender-mcp` থেকে `addon.py` নামাও → Blender: Edit → Preferences → Add-ons → Install → চালু করো।
2. uv install (Windows PowerShell): `powershell -c "irm https://astral.sh/uv/install.ps1 | iex"`
3. Claude যুক্ত করো:
   - Claude Code (PC-র terminal): `claude mcp add blender -- uvx blender-mcp`
   - অথবা Claude Desktop → Settings → Developer → Edit Config:
     `{"mcpServers": {"blender": {"command": "uvx", "args": ["blender-mcp"]}}}`
4. Blender-এ N চাপো → BlenderMCP tab → **Connect to Claude**। এখন PC-র Claude-কে বলো "study room বানাও" ইত্যাদি।

## ২. প্রজেক্ট cloud-এ পাঠানো
1. Blender: File → External Data → **Pack Resources** (texture ফাইলের ভেতরে ঢুকে যাবে)।
2. সেভ করো এই repo-তে: `blender/projects/<নাম>/scene.blend`
3. GitHub-এ push করো (GitHub Desktop দিয়ে সহজ)। ১০০ MB-এর বড় ফাইল হলে Google Drive লিংক দাও।

## ৩. Cloud-এ render
এই repo সিলেক্ট করা session-এ বলো: **"blender/projects/<নাম> render করো"** (still, বা frame 1-120, sample কত)।
Claude চালাবে:
```
blender -b blender/projects/<নাম>/scene.blend -P blender/render.py -- --frames 1-120 --samples 64
```
ফল: `blender/projects/<নাম>/renders/` (PNG ফ্রেম → ffmpeg দিয়ে MP4)।

Cloud-এ Blender 4.2 LTS, GPU নেই (CPU Cycles/EEVEE)। PC-তেও 4.2 বা কাছাকাছি সংস্করণ ব্যবহার করো।
নতুন cloud session-এ Blender আবার install লাগবে (README-র setup অংশ দেখো)।
