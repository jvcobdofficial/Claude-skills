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

Cloud-এ Blender 5.3.1, GPU নেই (CPU Cycles/EEVEE)। PC-তেও 5.3 (একই সংস্করণ) ব্যবহার করো।
নতুন cloud session-এ Blender আবার install লাগবে (README-র setup অংশ দেখো)।

## Cloud-এ MCP for Blender (Claude নিজেই Blender চালায়)
- Addon: `ahujasid/mcp-for-blender`-এর `addon.py`, cloud Blender-এ install করা।
- চালু: `blender/run_blender_mcp.sh` (Xvfb ভার্চুয়াল স্ক্রিনে Blender, port 9876-এ server)।
- Claude config: `claude mcp add -s user blender -- uvx mcp-for-blender` (নতুন session-এ blender tool হিসেবে আসে)।
- নতুন cloud session-এ আবার লাগবে: Blender install → addon install → `run_blender_mcp.sh` → mcp add।

## Helion 3D model

`characters/helion/3d/helion_3d.blend` is the rigged model, built by `build_helion.py` from `helion_turnaround_v11.png`.

| File | Use |
|---|---|
| `build_helion.py` | rebuilds the model from scratch (`blender -b --factory-startup -P build_helion.py`), then run `helion_poses.py` to add the actions |
| `helion_poses.py` | actions `HELION_idle`, `HELION_thinking`, `HELION_point`, `HELION_walk` |
| `turnaround.py`, `pose_sheet.py`, `turntable.py` | check renders |
| `place_in_study.py` | puts the model in the study room (`blender/projects/helion_study/scene_3d_helion.blend`) |

Posing: move `IK_hand.L/R` and `IK_foot.L/R`; rotate `head`, `chest`, `hips`, `fingers.L/R`. Mouth shape keys on `H_Mouth`: `smile`, `sad`.
