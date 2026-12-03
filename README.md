# claude-skills

Open a Claude Code session with this repository selected and everything below loads automatically.

- `.claude/skills/` - 339 skills: ECC (328), StickStory video pack (story-*), eyes, earshot, real-sound, voicestudio, voicestudio-maintainer
- `.claude/agents/` - 72 ECC agents
- `.claude/commands/` - 99 ECC slash commands
- `ecc-rules/` - ECC rule files (not auto-loaded; copy into `~/.claude/rules/ecc` if wanted)
- `StickStory-Pack/` - the video engine and the Great Train Robbery project (run `bash 00-setup/setup.sh` from that folder)

ECC hooks are NOT installed: ask before enabling them.

Command-line tools some skills need (install per session):
```
uv tool install git+https://github.com/moritzkremb/claude-eyes && eyes setup --fix
pip install "earshot @ git+https://github.com/Leonxlnx/earshot"
```
Re-create the Great Train Robbery audio: see StickStory-Pack/02-videos/great-train-robbery/STATUS.md (mix.wav and vo.wav are not committed).
