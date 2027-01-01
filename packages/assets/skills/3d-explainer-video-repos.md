# 3D Explainer Video Repos

Repos for making 3D explainer videos — explaining how a machine works, part by part, with cutaway/cross-section views.

## Best for machine explainers

### LFZDavid/explainer-video
- https://github.com/LFZDavid/explainer-video
- 133 deterministic Three.js / WebGL / Canvas templates recreating viral YouTube explainer styles (Vox, Kurzgesagt, Fern, 3Blue1Brown).
- Key style for machines: **3D Engineering Cutaway** (JaredOwen style) — follow a moving part from the whole machine into a working cross-section and back. Also 3D Microchip & Silicon Cutaway (Branch Education style).
- One prompt → finished 1080p MP4 with voice, captions and sound. $0 AI video cost, renders locally.
- Works with Claude Code, Codex, Antigravity, Cursor. Needs Node.js ≥ 20.

## Also useful

### manoletre/explainer-video
- https://github.com/manoletre/explainer-video
- Claude Code skill for narrated explainer videos: researches the topic, writes narration script, plans visuals, animates, voices locally (Kokoro), outputs MP4 with subtitles.
- Framework per video: Remotion, Motion Canvas, three.js (3D objects), ManimGX (3D math), Manim Community, Blender (realistic shots).
- Install: `git clone https://github.com/manoletre/explainer-video ~/.claude/skills/explainer-video`

### Hmzbo/animation-skills
- https://github.com/Hmzbo/animation-skills
- Monorepo of agent skills: Manim (3Blue1Brown-style explainers), Motion Canvas, three.js (GPU 3D product spins/particles/shaders), Remotion, GSAP.
- Install: `npx skills add Hmzbo/animation-skills`
