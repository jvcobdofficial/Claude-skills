# claude-skills

Open a Claude Code session with this repository selected and everything below loads automatically.

- **[SKILLS_GUIDE.md](SKILLS_GUIDE.md): সব skill-এর বাংলা গাইড ও তালিকা**
- `.claude/skills/` - 400 skills: ECC (328), StickStory video pack (story-*), eyes, earshot, real-sound, voicestudio, voicestudio-maintainer, lemo-opuscar, pixelfx, video-shotcraft, manim, librosa-audio, blender-mcp, react-three-rapier
- `.claude/agents/` - 72 ECC agents
- `.claude/commands/` - 99 ECC slash commands
- `ecc-rules/` - ECC rule files (not auto-loaded; copy into `~/.claude/rules/ecc` if wanted)
- `StickStory-Pack/` - the video engine and the Great Train Robbery project (run `bash 00-setup/setup.sh` from that folder)

ECC hooks are NOT installed: ask before enabling them.

Command-line tools some skills need (install per session):
```
uv tool install git+https://github.com/moritzkremb/claude-eyes && eyes setup --fix
pip install "earshot @ git+https://github.com/Leonxlnx/earshot"
pip install manim librosa soundfile          # manim, librosa-audio
```
- lemo-opuscar: its own `scripts/setup.sh` clones the style library to ~/lemo-opuscar on first use.
- pixelfx: clone https://github.com/patch-gg/pixelfx next to the project (Node only).
- blender-mcp: needs Blender on your own computer plus `claude mcp add blender -- uvx blender-mcp`.
Re-create the Great Train Robbery audio: see StickStory-Pack/02-videos/great-train-robbery/STATUS.md (mix.wav and vo.wav are not committed).

### Blender (cloud render)
```
curl -sSfL https://download.blender.org/release/Blender5.3/blender-5.3.1-linux-x64.tar.xz | tar xJ -C /home/user && ln -sf /home/user/blender-5.3.1-linux-x64/blender /usr/local/bin/blender
```
বিস্তারিত: `blender/README.md`
